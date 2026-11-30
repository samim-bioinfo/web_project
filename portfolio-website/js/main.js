/* ==========================================================================
   Public page logic — reads content from PF (data.js) and renders it
   ========================================================================== */

/* HOME */
function renderHome() {
  const el = document.getElementById("home-root");
  if (!el) return;
  const p = PF.getProfile();
  const initials = p.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const whatIDo = p.whatIDo.map((w, i) => `
    <div class="col-md-4">
      <div class="skill-card skill-card-${(i % 3) + 1}">
        <div class="skill-icon skill-icon-${(i % 3) + 1}"><i class="bi ${["bi-code-slash", "bi-palette", "bi-lightbulb"][i % 3]} fs-4"></i></div>
        <h5 class="skill-title mb-2">${w.title}</h5>
        <p class="skill-description small mb-0">${w.desc}</p>
      </div>
    </div>`).join("");

  el.innerHTML = `
    <section class="hero-section">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-5 order-lg-2 text-center">
            <div class="hero-avatar mx-auto">
            <img src="img/profile.png" alt="${p.name}" class="w-110 h-100" style="object-fit:cover;border-radius:inherit;">
            </div>
          </div>
          <div class="col-lg-7 order-lg-1">
            <p class="eyebrow mb-2">HI, I'M</p>
            <h1 class="hero-name font-head mb-2">${p.name}</h1>
            <p class="hero-role mb-3">${p.role}</p>
            <p class="text-secondary mb-4" style="max-width:520px;">${p.tagline}</p>
            <div class="d-flex flex-wrap gap-3">
              <a href="projects.html" class="btn-brand">View Projects</a>
              <a href="resume.html" class="btn-download-cv">Download CV</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <p class="eyebrow text-center">WHAT I DO</p>
        <div class="row g-4 mt-2">
          ${whatIDo}
        </div>
      </div>
    </section>`;
}

/* ABOUT  */
function renderAbout() {
  const el = document.getElementById("about-root");
  if (!el) return;
  const p = PF.getProfile();

  const skills = p.skills.map(s => `<span class="badge-skill me-2 mb-2">${s}</span>`).join("");
  const education = p.education.map(e => `
    <div class="timeline-item">
      <div class="timeline-year">${e.year}</div>
      <div class="timeline-title">${e.title}</div>
      <div class="timeline-org">${e.org}</div>
    </div>`).join("");

  el.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="section-title">About Me</h1>
        <div class="row g-5 mt-2">
          <div class="col-lg-5">
            <div class="hero-avatar mx-auto mx-lg-0" style="max-width:100%;">
              <img src="img/about.png" alt="${p.name}" class="w-100 h-130" style="object-fit:cover;border-radius:inherit;">
            </div>
          </div>
          <div class="col-lg-7">
            <p class="text-secondary mb-4">${p.about}</p>

            <div class="mb-4">
              <div class="info-row"><span class="label">Name</span><span class="value">${p.name}</span></div>
              <div class="info-row"><span class="label">Email</span><span class="value">${p.email}</span></div>
              <div class="info-row"><span class="label">Location</span><span class="value">${p.location}</span></div>
              <div class="info-row"><span class="label">Freelance</span><span class="value">${p.freelance}</span></div>
            </div>

            <h5 class="mb-3">Skills</h5>
            <div class="mb-4">${skills}</div>

            <h5 class="mb-3">Education</h5>
            <div class="timeline">${education}</div>
          </div>
        </div>
      </div>
    </section>`;
}

/* PROJECTS */
function renderProjects() {
  const el = document.getElementById("projects-root");
  if (!el) return;
  const projects = PF.getProjects();

  const cards = projects.map(pr => `
    <div class="col-md-6 col-lg-4">
      <div class="project-card">
        <div class="project-thumb">
          ${pr.image ? `<img src="${pr.image}" alt="${pr.title}" loading="lazy">` : `<i class="bi bi-window fs-1"></i>`}
        </div>
        <div class="project-body">
          <h5 class="project-title">${pr.title}</h5>
          <p class="project-desc">${pr.desc}</p>
          <div class="mb-3">${pr.tech.map(t => `<span class="tech-pill">${t}</span>`).join("")}</div>
          <a href="${pr.link || "#"}" class="btn-view-project btn-sm" target="_blank" rel="noopener">View Project</a>
        </div>
      </div>
    </div>`).join("");

  el.innerHTML = `
    <section class="section projects-section">
      <div class="container">
        <h1 class="section-title">My Projects</h1>
        <p class="section-sub">A selection of things I've designed and built.</p>
        <div class="row g-4">${cards || `<p class="text-secondary">No projects added yet.</p>`}</div>
      </div>
    </section>`;
}

/* ACHIEVEMENTS */
function renderAchievements() {
  const el = document.getElementById("achievements-root");
  if (!el) return;
  const list = [...PF.getAchievements()].sort((a, b) => b.year - a.year);

  const items = list.map(a => `
    <div class="timeline-item">
      <div class="ach-card d-flex gap-3 align-items-start">
        <div class="ach-icon"><i class="bi bi-award fs-5"></i></div>
        <div class="flex-grow-1">
          <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
            <h6 class="mb-1">${a.title}</h6>
            <span class="tech-pill">${a.year}</span>
          </div>
          <p class="text-primary-brand small fw-semibold mb-2">${a.org}</p>
          <p class="text-secondary small mb-0">${a.desc}</p>
        </div>
      </div>
    </div>`).join("");

  el.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="section-title">Achievements</h1>
        <p class="section-sub">Certificates, awards, and milestones along the way.</p>
        <div class="timeline" style="max-width:720px;">
          ${items || `<p class="text-secondary">No achievements added yet.</p>`}
        </div>
      </div>
    </section>`;
}

/* RESUME */
function renderResume() {
  const el = document.getElementById("resume-root");
  if (!el) return;
  const p = PF.getProfile();

  el.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="section-title">My Resume</h1>
        <p class="section-sub">A quick overview of my experience — preview or download the full PDF below.</p>
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="resume-preview p-2 mb-4">
              <iframe src="assets/resume.pdf#view=FitH" title="${p.name} — Resume" style="width:100%;height:540px;border:0;border-radius:var(--radius-sm);background:#fff;"></iframe>
            </div>
            <div class="text-center">
              <a href="assets/resume.pdf" download="Samim_Mondal_Resume.pdf" id="downloadResumeBtn" class="btn-dark-brand">
                <i class="bi bi-download me-1"></i> Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}

/* CONTACT */
function renderContact() {
  const el = document.getElementById("contact-root");
  if (!el) return;
  const p = PF.getProfile();

  el.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="section-title">Get In Touch</h1>
        <p class="section-sub">Have a project in mind? Send a message and I'll get back to you.</p>
        <div class="row g-5">
          <div class="col-lg-7">
            <form class="contact-form" id="contactForm" novalidate>
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label small">Your Name</label>
                  <input type="text" class="form-control" name="name" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label small">Email Address</label>
                  <input type="email" class="form-control" name="email" required>
                </div>
                <div class="col-12">
                  <label class="form-label small">Subject</label>
                  <input type="text" class="form-control" name="Subject" required>
                </div>
                <div class="col-12">
                  <label class="form-label small">Message</label>
                  <textarea class="form-control" name="message" rows="5" required></textarea>
                </div>
                <div class="col-12">
                  <button type="submit" class="btn-brand">Send Message</button>
                  <span class="ms-3 small text-success d-none" id="contactSuccess"><i class="bi bi-check-circle-fill me-1"></i>Message sent!</span>
                  <span class="ms-3 small text-danger d-none" id="contactError"><i class="bi bi-exclamation-circle-fill me-1"></i>Unable to send message. Please try again.</span>
                </div>
              </div>
            </form>
          </div>
          <div class="col-lg-5">
            <h5 class="mb-3">Contact Info</h5>
            <div class="contact-info-row">
              <span class="contact-info-icon"><i class="bi bi-envelope"></i></span>
              <span>${p.email}</span>
            </div>
            <div class="contact-info-row">
              <span class="contact-info-icon"><i class="bi bi-telephone"></i></span>
              <span>${p.phone}</span>
            </div>
            <div class="contact-info-row">
              <span class="contact-info-icon"><i class="bi bi-geo-alt"></i></span>
              <span>${p.location}</span>
            </div>
            <h5 class="mt-4 mb-3">Follow Me</h5>
            <div class="d-flex gap-2">
              <a class="social-icon" href="${p.linkedin}" target="_blank" rel="noopener"><i class="bi bi-linkedin"></i></a>
              <a class="social-icon" href="${p.github}" target="_blank" rel="noopener"><i class="bi bi-github"></i></a>
              <a class="social-icon" href="${p.twitter}" target="_blank" rel="noopener"><i class="bi bi-twitter"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  document.getElementById("contactForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const fd = new FormData(this);
    const name = fd.get("name").toString().trim();
    const email = fd.get("email").toString().trim();
    const subject = fd.get("Subject").toString().trim();
    const message = fd.get("message").toString().trim();
    const params = {
      title: "New Contact Form Message",
      name,
      email,
      Subject: subject,
      message
    };
    const messages = PF.getMessages();
    messages.unshift({
      id: pfUid("m"),
      name,
      email,
      subject,
      message,
      date: new Date().toISOString().slice(0, 10),
      read: false
    });
    PF.saveMessages(messages);
    const successEl = document.getElementById("contactSuccess");
    const errorEl = document.getElementById("contactError");
    successEl.classList.add("d-none");
    errorEl.classList.add("d-none");
    try {
      await emailjs.send("service_lnaefs3", "template_iw5inbo", params);
      this.reset();
      successEl.classList.remove("d-none");
      setTimeout(() => successEl.classList.add("d-none"), 4000);
    } catch (error) {
      console.error("EmailJS send failed:", error);
      errorEl.classList.remove("d-none");
    }
  });
}
