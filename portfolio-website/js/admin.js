

const ADMIN_USERNAME = "samim";
const ADMIN_PASSWORD = "zxcv@1234";

/* LOGIN */
function initAdminLogin() {
  const form = document.getElementById("adminLoginForm");
  if (!form) return;

  if (PF.isLoggedIn()) {
    window.location.href = "admin-dashboard.html";
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const user = document.getElementById("loginUsername").value.trim();
    const pass = document.getElementById("loginPassword").value;
    const errorEl = document.getElementById("loginError");

    if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
      PF.login();
      window.location.href = "admin-dashboard.html";
    } else {
      errorEl.classList.remove("d-none");
    }
  });

  document.getElementById("togglePassword")?.addEventListener("click", function () {
    const input = document.getElementById("loginPassword");
    const icon = this.querySelector("i");
    if (input.type === "password") {
      input.type = "text";
      icon.className = "bi bi-eye-slash";
    } else {
      input.type = "password";
      icon.className = "bi bi-eye";
    }
  });
}

/* DASHBOARD */
function initAdminDashboard() {
  const root = document.getElementById("dashboard-root");
  if (!root) return;

  const projects = PF.getProjects();
  const achievements = PF.getAchievements();
  const messages = PF.getMessages();
  const unread = messages.filter(m => !m.read).length;

  document.getElementById("statProjects").textContent = projects.length;
  document.getElementById("statAchievements").textContent = achievements.length;
  document.getElementById("statMessages").textContent = messages.length;
  document.getElementById("statUnread").textContent = unread;

  const recentProjects = projects.slice(0, 3).map(p => `
    <tr>
      <td>${p.title}</td>
      <td class="text-secondary">${p.tech.join(", ")}</td>
      <td><span class="status-badge ${p.status === "Published" ? "status-published" : "status-draft"}">${p.status}</span></td>
    </tr>`).join("");
  document.getElementById("recentProjectsBody").innerHTML = recentProjects || `<tr><td colspan="3" class="text-secondary text-center">No projects yet</td></tr>`;

  const recentMessages = messages.slice(0, 3).map(m => `
    <tr>
      <td>${m.name}</td>
      <td class="text-secondary text-truncate d-inline-block" style="max-width:180px;">${m.message}</td>
      <td class="text-secondary">${m.date}</td>
    </tr>`).join("");
  document.getElementById("recentMessagesBody").innerHTML = recentMessages || `<tr><td colspan="3" class="text-secondary text-center">No messages yet</td></tr>`;
}

/* PROJECTS CRUD */
let editingProjectId = null;

function initAdminProjects() {
  const root = document.getElementById("projects-admin-root");
  if (!root) return;

  renderProjectsTable();

  document.getElementById("addProjectBtn").addEventListener("click", () => openProjectModal());
  document.getElementById("saveProjectBtn").addEventListener("click", saveProject);
  document.getElementById("projImage").addEventListener("input", updateProjectImagePreview);
  document.getElementById("projImageFile").addEventListener("change", loadProjectImageFile);
}

function renderProjectsTable() {
  const projects = PF.getProjects();
  const tbody = document.getElementById("projectsTableBody");
  tbody.innerHTML = projects.map(p => `
    <tr>
      <td class="fw-semibold">${p.title}</td>
      <td class="text-secondary">${p.tech.join(", ")}</td>
      <td><span class="status-badge ${p.status === "Published" ? "status-published" : "status-draft"}">${p.status}</span></td>
      <td>
        <div class="d-flex gap-2">
          <button class="icon-btn" onclick="openProjectModal('${p.id}')" aria-label="Edit"><i class="bi bi-pencil"></i></button>
          <button class="icon-btn" onclick="viewProject('${p.id}')" aria-label="View"><i class="bi bi-eye"></i></button>
          <button class="icon-btn danger" onclick="deleteProject('${p.id}')" aria-label="Delete"><i class="bi bi-trash"></i></button>
        </div>
      </td>
    </tr>`).join("") || `<tr><td colspan="4" class="text-secondary text-center py-4">No projects yet — click "Add New Project" to create one.</td></tr>`;
}

function openProjectModal(id) {
  editingProjectId = id || null;
  const modalTitle = document.getElementById("projectModalLabel");
  const form = document.getElementById("projectForm");
  form.reset();

  if (id) {
    const p = PF.getProjects().find(x => x.id === id);
    modalTitle.textContent = "Edit Project";
    document.getElementById("projTitle").value = p.title;
    document.getElementById("projDesc").value = p.desc;
    document.getElementById("projTech").value = p.tech.join(", ");
    document.getElementById("projStatus").value = p.status;
    document.getElementById("projLink").value = p.link || "";
    document.getElementById("projImage").value = p.image && !p.image.startsWith("data:") ? p.image : "";
    updateProjectImagePreview(p.image || "");
  } else {
    modalTitle.textContent = "Add New Project";
    updateProjectImagePreview("");
  }
  new bootstrap.Modal(document.getElementById("projectModal")).show();
}

function saveProject() {
  const title = document.getElementById("projTitle").value.trim();
  if (!title) return;
  const desc = document.getElementById("projDesc").value.trim();
  const tech = document.getElementById("projTech").value.split(",").map(t => t.trim()).filter(Boolean);
  const status = document.getElementById("projStatus").value;
  const link = document.getElementById("projLink").value.trim();
  const image = document.getElementById("projImage").dataset.image || document.getElementById("projImage").value.trim();

  const projects = PF.getProjects();
  if (editingProjectId) {
    const idx = projects.findIndex(p => p.id === editingProjectId);
    projects[idx] = { ...projects[idx], title, desc, tech, status, link, image };
  } else {
    projects.unshift({ id: pfUid("p"), title, desc, tech, status, link, image });
  }
  PF.saveProjects(projects);
  renderProjectsTable();
  bootstrap.Modal.getInstance(document.getElementById("projectModal")).hide();
}

function updateProjectImagePreview(image) {
  const input = document.getElementById("projImage");
  const preview = document.getElementById("projImagePreview");
  const imageSource = typeof image === "string" ? image : input.value.trim();
  if (!imageSource) {
    input.dataset.image = "";
    preview.src = "";
    preview.classList.add("d-none");
    return;
  }
  input.dataset.image = imageSource;
  preview.src = imageSource;
  preview.classList.remove("d-none");
  preview.onerror = () => preview.classList.add("d-none");
}

function loadProjectImageFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => updateProjectImagePreview(reader.result));
  reader.readAsDataURL(file);
}

function viewProject(id) {
  const p = PF.getProjects().find(x => x.id === id);
  alert(`${p.title}\n\n${p.desc}\n\nTech: ${p.tech.join(", ")}\nStatus: ${p.status}`);
}

function deleteProject(id) {
  if (!confirm("Delete this project? This cannot be undone.")) return;
  const projects = PF.getProjects().filter(p => p.id !== id);
  PF.saveProjects(projects);
  renderProjectsTable();
}

/* ACHIEVEMENTS CRUD */
let editingAchievementId = null;

function initAdminAchievements() {
  const root = document.getElementById("achievements-admin-root");
  if (!root) return;

  renderAchievementsTable();

  document.getElementById("addAchievementBtn").addEventListener("click", () => openAchievementModal());
  document.getElementById("saveAchievementBtn").addEventListener("click", saveAchievement);
}

function renderAchievementsTable() {
  const list = [...PF.getAchievements()].sort((a, b) => b.year - a.year);
  const tbody = document.getElementById("achievementsTableBody");
  tbody.innerHTML = list.map(a => `
    <tr>
      <td class="fw-semibold">${a.title}</td>
      <td class="text-secondary">${a.org}</td>
      <td class="text-secondary">${a.year}</td>
      <td>
        <div class="d-flex gap-2">
          <button class="icon-btn" onclick="openAchievementModal('${a.id}')" aria-label="Edit"><i class="bi bi-pencil"></i></button>
          <button class="icon-btn" onclick="viewAchievement('${a.id}')" aria-label="View"><i class="bi bi-eye"></i></button>
          <button class="icon-btn danger" onclick="deleteAchievement('${a.id}')" aria-label="Delete"><i class="bi bi-trash"></i></button>
        </div>
      </td>
    </tr>`).join("") || `<tr><td colspan="4" class="text-secondary text-center py-4">No achievements yet — click "Add New Achievement" to create one.</td></tr>`;
}

function openAchievementModal(id) {
  editingAchievementId = id || null;
  const modalTitle = document.getElementById("achievementModalLabel");
  const form = document.getElementById("achievementForm");
  form.reset();

  if (id) {
    const a = PF.getAchievements().find(x => x.id === id);
    modalTitle.textContent = "Edit Achievement";
    document.getElementById("achTitle").value = a.title;
    document.getElementById("achOrg").value = a.org;
    document.getElementById("achYear").value = a.year;
    document.getElementById("achDesc").value = a.desc;
  } else {
    modalTitle.textContent = "Add New Achievement";
  }
  new bootstrap.Modal(document.getElementById("achievementModal")).show();
}

function saveAchievement() {
  const title = document.getElementById("achTitle").value.trim();
  if (!title) return;
  const org = document.getElementById("achOrg").value.trim();
  const year = document.getElementById("achYear").value.trim();
  const desc = document.getElementById("achDesc").value.trim();

  const list = PF.getAchievements();
  if (editingAchievementId) {
    const idx = list.findIndex(a => a.id === editingAchievementId);
    list[idx] = { ...list[idx], title, org, year, desc };
  } else {
    list.unshift({ id: pfUid("a"), title, org, year, desc });
  }
  PF.saveAchievements(list);
  renderAchievementsTable();
  bootstrap.Modal.getInstance(document.getElementById("achievementModal")).hide();
}

function viewAchievement(id) {
  const a = PF.getAchievements().find(x => x.id === id);
  alert(`${a.title}\n${a.org} — ${a.year}\n\n${a.desc}`);
}

function deleteAchievement(id) {
  if (!confirm("Delete this achievement? This cannot be undone.")) return;
  const list = PF.getAchievements().filter(a => a.id !== id);
  PF.saveAchievements(list);
  renderAchievementsTable();
}

/* MESSAGES */
function initAdminMessages() {
  const root = document.getElementById("messages-admin-root");
  if (!root) return;

  renderMessagesTable();
  document.getElementById("deleteSelectedBtn").addEventListener("click", deleteSelectedMessages);
  document.getElementById("selectAllMessages").addEventListener("change", function () {
    document.querySelectorAll(".msg-checkbox").forEach(cb => cb.checked = this.checked);
  });
}

function renderMessagesTable() {
  const messages = PF.getMessages();
  const tbody = document.getElementById("messagesTableBody");
  tbody.innerHTML = messages.map((m, i) => `
    <tr class="${m.read ? "" : "fw-semibold"}">
      <td><input type="checkbox" class="form-check-input msg-checkbox" data-id="${m.id}"></td>
      <td>${i + 1}</td>
      <td>${m.name}</td>
      <td class="text-secondary">${m.email}</td>
      <td class="text-secondary">${m.subject || "-"}</td>
      <td class="text-secondary text-truncate d-inline-block" style="max-width:260px;">${m.message}</td>
      <td class="text-secondary">${m.date}</td>
      <td>
        <div class="d-flex gap-2">
          <button class="icon-btn" onclick="viewMessage('${m.id}')" aria-label="View"><i class="bi bi-eye"></i></button>
          <button class="icon-btn danger" onclick="deleteMessage('${m.id}')" aria-label="Delete"><i class="bi bi-trash"></i></button>
        </div>
      </td>
    </tr>`).join("") || `<tr><td colspan="8" class="text-secondary text-center py-4">No messages yet.</td></tr>`;
}

function viewMessage(id) {
  const messages = PF.getMessages();
  const m = messages.find(x => x.id === id);
  m.read = true;
  PF.saveMessages(messages);
  alert(`From: ${m.name} <${m.email}>\nSubject: ${m.subject || "-"}\nDate: ${m.date}\n\n${m.message}`);
  renderMessagesTable();
}

function deleteMessage(id) {
  if (!confirm("Delete this message?")) return;
  const messages = PF.getMessages().filter(m => m.id !== id);
  PF.saveMessages(messages);
  renderMessagesTable();
}

function deleteSelectedMessages() {
  const ids = [...document.querySelectorAll(".msg-checkbox:checked")].map(cb => cb.dataset.id);
  if (!ids.length) { alert("Select at least one message to delete."); return; }
  if (!confirm(`Delete ${ids.length} selected message(s)?`)) return;
  const messages = PF.getMessages().filter(m => !ids.includes(m.id));
  PF.saveMessages(messages);
  renderMessagesTable();
}
