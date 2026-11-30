# Portfolio Website

A clean, responsive portfolio website with a public client side and a private admin panel, built with HTML, CSS, Bootstrap 5, and vanilla JavaScript.

## How to run it

No build step needed — it's a static site.

1. Unzip / open the folder.
2. Open `index.html` in your browser (or right-click → "Open with Live Server" in VS Code for the best experience).
3. To try the admin panel, go to `admin-login.html`.

**Admin demo login:**
- Username: `admin`
- Password: `admin123`

Change these in `js/admin.js` (top of the file — `ADMIN_USERNAME` / `ADMIN_PASSWORD`) before you publish the site anywhere public. This is a front-end-only demo login (no real server), so treat it as a way to gate the admin UI, not real security.

## Pages

**Client side (public)** — one scrolling page
`index.html` contains every section (Home, About, Projects, Achievements, Resume, Contact) stacked top to bottom. The navbar links (`#home`, `#about`, etc.) smooth-scroll you to each section instead of loading a new page, and a "back to top" button appears once you scroll down.

The old `about.html`, `projects.html`, `achievements.html`, `resume.html`, and `contact.html` files still exist as redirect stubs — they instantly forward to the matching section on `index.html`, so any old bookmarks or shared links (e.g. `contact.html`) still work.

Contact messages sent from the Contact section appear in the admin Messages page.

**Admin side (private)**
- `admin-login.html` — Login
- `admin-dashboard.html` — Overview stats + recent activity
- `admin-projects.html` — Add / edit / delete projects
- `admin-achievements.html` — Add / edit / delete achievements
- `admin-messages.html` — View / delete contact messages

## How the content works

All content (your profile info, projects, achievements, and messages) lives in the browser's `localStorage`, seeded from defaults in `js/data.js`. That means:

- Anything you add/edit/delete in the Admin Panel instantly reflects on the public pages — no backend required.
- Messages submitted through the Contact page show up in Admin → Messages.

### Quick personalization
Open `js/data.js` and edit the `DEFAULT_PROFILE`, `DEFAULT_PROJECTS`, and `DEFAULT_ACHIEVEMENTS` objects at the top — this is the fastest way to put in your real name, bio, skills, email, social links, projects, and achievements.

### Resume
Replace `assets/resume.pdf` with your real resume file (same file name) so the "Download Resume (PDF)" button on the CV page serves your actual resume. A placeholder PDF is included so the button works out of the box.

## Notes on going live / connecting a real backend

This build is fully front-end (no server), which keeps it easy to host anywhere (GitHub Pages, Netlify, Vercel, etc.). If you later want:
- A real login system → replace the check in `js/admin.js` with a call to your backend/auth provider.
- The contact form to actually email you → connect it to a service like Formspree, EmailJS, or your own backend endpoint, or replace the `fetch`/save logic in `js/main.js`'s `renderContact()`.
- Shared/multi-device data → swap the `localStorage` calls in `js/data.js` for real API calls to a database.

## Tech used
- HTML5, CSS3 (custom design system in `css/style.css`)
- Bootstrap 5 (layout, grid, modals, forms)
- Bootstrap Icons
- Vanilla JavaScript (no build tools required)
- Google Fonts: Poppins (headings) + Inter (body)
