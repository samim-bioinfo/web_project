/* ==========================================================================
   Portfolio Website — Data Layer
   Everything is stored in localStorage so the Admin Panel can edit content
   and have it reflect instantly on the public (client) pages.
   Edit the DEFAULT_* objects below to personalise the site quickly.
   ========================================================================== */

const STORAGE_KEYS = {
  profile: "pf_profile",
  projects: "pf_projects",
  achievements: "pf_achievements",
  messages: "pf_messages",
  auth: "pf_admin_logged_in",
  dataVersion: "pf_data_version",
  projectImageVersion: "pf_project_image_version"
};

const DEFAULT_DATA_VERSION = "4";

/* Default / seed content — EDIT THIS TO ADD YOUR OWN INFO */

const DEFAULT_PROFILE = {
  name: "Samim Mondal",
  role: "Bioinformatics Student | Web Developer",
  tagline: "I’m a Bioinformatics Engineer driven by curiosity at the intersection of bioinformatics, artificial intelligence, computational biology, design, and healthcare innovation.",
  email: "samimdoc24by7@gmail.com",
  phone: "+91 6289827241",
  location: "Kolkata, West Bengal, India",
  freelance: "Available for freelance work",
  linkedin: "https://www.linkedin.com/in/samim-mondal-8a8933374",
  github: "https://github.com/samim-bioinfo",
  twitter: "https://twitter.com/",
  instagram: "https://www.instagram.com/hi_itz_samim?igsh=MTdqNm0yM245YzV0dA==",
  about: "I'm a web developer who enjoys turning ideas into simple, usable interfaces. I focus on writing clean code, keeping designs uncluttered, and building products that work well on every screen size. I'm always keen to learn new tools and take on projects that push my skills further.",
  skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Node.js", "Git", "SQL"],
  education: [
    { year: "2025", title: "B.Tech Bioinformatics", org: "Marwadi University" },
    { year: "2022", title: "Web Development", org: "Certification" },
    { year: "2024", title: "AI/ML", org: "Certification" }
  ],
  whatIDo: [
    { title: "Web Development", desc: "Building responsive, fast, and reliable websites from the ground up." },
    { title: "UI / UX Design", desc: "Designing clean, user-friendly interfaces that are easy to navigate." },
    { title: "Problem Solving", desc: "Breaking down complex requirements into simple, working solutions." }
  ]
};

const DEFAULT_PROJECTS = [
  { id: "p1", title: "E-Commerce Storefront", desc: "A responsive online store with cart, checkout, and product filtering.", tech: ["HTML", "CSS", "JS"], status: "Published", link: "#", image: "img/web1.png" },
  { id: "p2", title: "Task Manager App", desc: "A drag-and-drop task board to organise daily work and projects.", tech: ["React", "Node.js"], status: "Published", link: "#" },
  { id: "p3", title: "Personal Blog Platform", desc: "A minimal blogging platform with markdown support and tags.", tech: ["MongoDB", "Express"], status: "Draft", link: "#" },
  { id: "p4", title: "Weather Dashboard", desc: "Live weather lookup with a clean, card-based dashboard layout.", tech: ["JavaScript", "API"], status: "Published", link: "#" }
];

const DEFAULT_ACHIEVEMENTS = [
  { id: "a1", title: "Hackathon Winner", org: "XYZ Hackathon", year: "2024", desc: "Placed first among 40+ teams for a campus-wide innovation hackathon." },
  { id: "a2", title: "Best Project Award", org: "Tech Fest", year: "2023", desc: "Recognised for the most impactful final-year academic project." },
  { id: "a3", title: "JavaScript Certificate", org: "Coursera", year: "2022", desc: "Completed an advanced course covering modern JavaScript and ES6+." },
  { id: "a4", title: "Web Dev Certificate", org: "Udemy", year: "2021", desc: "Finished a full-stack web development bootcamp course." }
];

const DEFAULT_MESSAGES = [
  { id: "m1", name: "John Doe", email: "john@example.com", message: "Great portfolio! I have a project for you.", date: "2026-05-10", read: false },
  { id: "m2", name: "Jane Smith", email: "jane@example.com", message: "I'd like to work with you on a project.", date: "2026-05-08", read: false },
  { id: "m3", name: "Alex Brown", email: "alex@example.com", message: "Amazing work! Keep it up.", date: "2026-05-05", read: true }
];

/* Storage helpers */

function pfLoad(key, fallback) {
  try {
    if (localStorage.getItem(STORAGE_KEYS.dataVersion) !== DEFAULT_DATA_VERSION) {
      localStorage.setItem(STORAGE_KEYS.dataVersion, DEFAULT_DATA_VERSION);
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }

    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function pfSave(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function pfUid(prefix) {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}

const PF = {
  getProfile: () => pfLoad(STORAGE_KEYS.profile, DEFAULT_PROFILE),
  saveProfile: (p) => pfSave(STORAGE_KEYS.profile, p),

  getProjects: () => {
    const projects = pfLoad(STORAGE_KEYS.projects, DEFAULT_PROJECTS);
    if (localStorage.getItem(STORAGE_KEYS.projectImageVersion) !== "1" && projects.length) {
      const portfolioProject = projects.find(project => project.title.toLowerCase().includes("portfolio"));
      const project = portfolioProject || projects[0];
      if (!project.image) {
        project.image = "img/web1.png";
        pfSave(STORAGE_KEYS.projects, projects);
      }
      localStorage.setItem(STORAGE_KEYS.projectImageVersion, "1");
    }
    return projects;
  },
  saveProjects: (list) => pfSave(STORAGE_KEYS.projects, list),

  getAchievements: () => pfLoad(STORAGE_KEYS.achievements, DEFAULT_ACHIEVEMENTS),
  saveAchievements: (list) => pfSave(STORAGE_KEYS.achievements, list),

  getMessages: () => pfLoad(STORAGE_KEYS.messages, DEFAULT_MESSAGES),
  saveMessages: (list) => pfSave(STORAGE_KEYS.messages, list),

  isLoggedIn: () => sessionStorage.getItem(STORAGE_KEYS.auth) === "true",
  login: () => sessionStorage.setItem(STORAGE_KEYS.auth, "true"),
  logout: () => sessionStorage.removeItem(STORAGE_KEYS.auth)
};
