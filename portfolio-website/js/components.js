/* ==========================================================================
   Shared UI components — public navbar/footer + admin sidebar/topbar
   ========================================================================== */

const PUBLIC_NAV_LINKS = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "projects", label: "Projects" },
  { key: "achievements", label: "Achievements" },
  { key: "resume", label: "CV" },
  { key: "contact", label: "Contact" }
];

function renderSiteHeader(activePage) {
  const profile = PF.getProfile();
  const initials = profile.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const navItems = PUBLIC_NAV_LINKS.map(l => `
    <li class="nav-item">
      <a class="nav-link ${activePage === l.key ? "active" : ""}" href="#${l.key}" data-nav-key="${l.key}">${l.label}</a>
    </li>`).join("");

  const html = `
  <nav class="navbar navbar-expand-lg site-header py-3">
    <div class="container">
      <a class="navbar-brand" href="#home" data-nav-key="home">
        <span class="logo-mark">${initials}</span> ${profile.name}
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          ${navItems}
          <li class="nav-item ms-lg-3">
            <a class="btn btn-admin-login" href="admin-login.html">Admin Login</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>`;
  document.getElementById("site-header").innerHTML = html;

  // Smooth-scroll to section on click, and collapse mobile menu after
  document.querySelectorAll("#site-header a[data-nav-key]").forEach(link => {
    link.addEventListener("click", (e) => {
      const key = link.dataset.navKey;
      const target = document.getElementById(key);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${key}`);
        const collapseEl = document.getElementById("mainNav");
        if (collapseEl && collapseEl.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
        }
      }
    });
  });
}

/* Highlights the nav link for whichever section is currently in view */
function initScrollSpy(sectionKeys) {
  const sections = sectionKeys
    .map(key => document.getElementById(key))
    .filter(Boolean);
  if (!sections.length) return;

  const setActive = (key) => {
    document.querySelectorAll("#site-header .nav-link[data-nav-key]").forEach(link => {
      link.classList.toggle("active", link.dataset.navKey === key);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

  sections.forEach(sec => observer.observe(sec));
}

function renderSiteFooter() {
  const profile = PF.getProfile();
  const year = new Date().getFullYear();
  const html = `
  <footer class="site-footer">
    <div class="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
      <div class="d-flex gap-2">
        <a class="social-icon" href="${profile.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
        <a class="social-icon" href="${profile.github}" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github"></i></a>
        <a class="social-icon" href="${profile.twitter}" target="_blank" rel="noopener" aria-label="Twitter"><i class="bi bi-twitter"></i></a>
        <a class="social-icon" href="${profile.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
      </div>
      <p class="footer-text mb-0 small">&copy; ${year} ${profile.name}. All rights reserved.</p>
    </div>
  </footer>`;
  document.getElementById("site-footer").innerHTML = html;
}

function initPublicChrome(activePage) {
  renderSiteHeader(activePage);
  renderSiteFooter();
}

/* ADMIN CHROME */

function guardAdminPage() {
  if (!PF.isLoggedIn()) {
    window.location.href = "admin-login.html";
  }
}

function renderAdminSidebar(activePage) {
  const profile = PF.getProfile();
  const initials = profile.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const links = [
    { key: "dashboard", label: "Dashboard", href: "admin-dashboard.html", icon: "bi-grid-1x2" },
    { key: "projects", label: "Projects", href: "admin-projects.html", icon: "bi-folder2" },
    { key: "achievements", label: "Achievements", href: "admin-achievements.html", icon: "bi-award" },
    { key: "messages", label: "Messages", href: "admin-messages.html", icon: "bi-envelope" },
    { key: "profile", label: "Profile", href: "admin-dashboard.html", icon: "bi-person" }
  ];
  const navItems = links.map(l => `
    <a class="nav-link ${activePage === l.key ? "active" : ""}" href="${l.href}">
      <i class="bi ${l.icon}"></i> ${l.label}
    </a>`).join("");

  const html = `
    <div class="brand">
      <span class="logo-mark">${initials}</span> ${profile.name}
    </div>
    <nav class="d-flex flex-column">
      ${navItems}
      <a class="nav-link logout-link mt-3" href="#" id="adminLogoutBtn">
        <i class="bi bi-box-arrow-right"></i> Logout
      </a>
    </nav>`;
  const el = document.getElementById("admin-sidebar");
  el.innerHTML = html;

  document.getElementById("adminLogoutBtn").addEventListener("click", (e) => {
    e.preventDefault();
    PF.logout();
    window.location.href = "admin-login.html";
  });
}

function renderAdminTopbar(title) {
  const profile = PF.getProfile();
  const initials = profile.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const html = `
    <div class="d-flex align-items-center gap-3">
      <button class="sidebar-toggle-btn" id="sidebarToggleBtn" aria-label="Toggle menu"><i class="bi bi-list fs-5"></i></button>
      <h1 class="h4 mb-0 font-head">${title}</h1>
    </div>
    <div class="d-flex align-items-center gap-2">
      <span class="admin-avatar">${initials}</span>
      <span class="fw-semibold small d-none d-sm-inline">${profile.name}</span>
    </div>`;
  document.getElementById("admin-topbar").innerHTML = html;

  document.getElementById("sidebarToggleBtn")?.addEventListener("click", () => {
    document.getElementById("admin-sidebar").classList.toggle("open");
  });
}

function initAdminChrome(activePage, title) {
  guardAdminPage();
  renderAdminSidebar(activePage);
  renderAdminTopbar(title);
}
