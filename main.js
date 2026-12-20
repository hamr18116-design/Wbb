/* =========================================================
   main.js - shared layout (nav/footer) + page rendering.
   Needs data.js loaded first. Each page has <body data-page="...">
   and main.js runs only the function for that page.
   ========================================================= */

/* ---------- 1. Helpers ---------- */

// "2027-01-10" -> "Sun, 10 Jan 2027"
function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

// Draws a gradient picture with an emoji as an inline SVG data URI
function placeholderImage(colors, icon) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><rect width="640" height="400" fill="url(#g)"/><text x="320" y="240" font-size="130" text-anchor="middle">${icon}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const $ = (selector) => document.querySelector(selector);

// Uses the real photo (item.img) if it exists, otherwise the generated placeholder
function getImage(item) {
  return item.img ? item.img : placeholderImage(item.color, item.icon);
}

/* ---------- 2. Shared header and footer ---------- */

// Add or rename pages here and every page updates
const NAV_LINKS = [
  { href: "index.html", label: "Home", page: "home" },
  { href: "events.html", label: "Events", page: "events" },
  { href: "members.html", label: "Members", page: "members" },
  { href: "projects.html", label: "Projects", page: "projects" },
  { href: "gallery.html", label: "Gallery", page: "gallery" },
  { href: "about.html", label: "About", page: "about" },
  { href: "join-club.html", label: "Join", page: "join" },
  { href: "contact.html", label: "Contact", page: "contact" }
];

function renderLayout() {
  const current = document.body.dataset.page;
  // event-details and register belong to the Events section in the menu
  const activePage = (current === "event-details" || current === "register") ? "events" : current;
  const links = NAV_LINKS.map(l => `<li><a href="${l.href}" class="${l.page === activePage ? "active" : ""}" ${l.page === activePage ? 'aria-current="page"' : ""}>${l.label}</a></li>`).join("");

  $("#site-header").outerHTML = `
    <header class="site-header">
      <div class="container nav-wrap">
        <a class="logo" href="index.html">${CLUB.short}<span>.</span> Tech Innovators Club</a>
        <button class="menu-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false" aria-controls="navLinks">☰</button>
        <nav aria-label="Main navigation"><ul class="nav-links" id="navLinks">${links}</ul></nav>
      </div>
    </header>`;

  $("#site-footer").outerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div><h3>${CLUB.name}</h3><p>A student club of the Information Technology Department, Borg El Arab Technological University.</p></div>
        <div><h3>Quick links</h3><ul>${NAV_LINKS.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul></div>
        <div><h3>Contact</h3><p>${CLUB.location}<br>${CLUB.email}<br>${CLUB.phone}</p></div>
      </div>
      <div class="container copyright">Web Development I - Level 2 - IT Department - BETU. Sample data for educational use.</div>
    </footer>`;

  // Mobile menu toggle
  const btn = $("#menuBtn"), menu = $("#navLinks");
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "✕" : "☰";
  });
}

/* ---------- 3. Reusable card builders ---------- */

function eventCard(e) {
  return `<article class="card">
    <img class="card-img" src="${getImage(e)}" alt="${e.title}">
    <div class="card-body">
      <span class="tag ${e.category}">${e.category}</span>
      <h3>${e.title}</h3>
      <span class="date-badge">${formatDate(e.date)}</span>
      <p class="meta">🕐 ${e.time}<br>📍 ${e.location}</p>
      <div class="card-actions">
        <a class="btn btn-small btn-outline dark" href="event-details.html?id=${e.id}">Details</a>
        <a class="btn btn-small" href="register.html?id=${e.id}">Register</a>
      </div>
    </div></article>`;
}

function initials(name) { return name.replace("Dr. ", "").split(" ").map(w => w[0]).slice(0, 2).join(""); }

/* ---------- 4. Page: Home ---------- */
function renderHome() {
  // Next 3 events sorted by date
  const next = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  $("#homeEvents").innerHTML = next.map(eventCard).join("");

  $("#newsList").innerHTML = NEWS.map(n => `
    <article class="card news-item"><div class="card-body">
      <span class="meta">${formatDate(n.date)}</span><h3>${n.title}</h3><p>${n.text}</p>
    </div></article>`).join("");
}

/* ---------- 5. Page: Events (search + filter + sort) ---------- */
function renderEvents() {
  const search = $("#eventSearch"), cat = $("#eventCategory"), sort = $("#eventSort"), list = $("#eventsList"), count = $("#eventCount");

  function update() {
    const q = search.value.trim().toLowerCase();
    let result = EVENTS.filter(e =>
      (cat.value === "all" || e.category === cat.value) &&
      (e.title + " " + e.location + " " + e.desc + " " + e.speaker).toLowerCase().includes(q));
    result.sort((a, b) => sort.value === "latest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
    count.textContent = `${result.length} event${result.length === 1 ? "" : "s"} found`;
    list.innerHTML = result.length ? result.map(eventCard).join("") : `<p class="empty">No events match your search. Try a different word or choose "All categories".</p>`;
  }
  [search, cat, sort].forEach(el => el.addEventListener("input", update));
  $("#eventReset").addEventListener("click", () => { search.value = ""; cat.value = "all"; sort.value = "soonest"; update(); });
  update();
}

/* ---------- 6. Page: Event details (reads ?id= from the URL) ---------- */
function renderEventDetails() {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const e = EVENTS.find(ev => ev.id === id);
  const box = $("#eventDetail");
  if (!e) {
    box.innerHTML = `<div class="empty">We could not find that event. <a href="events.html">Back to all events</a></div>`;
    return;
  }
  document.title = e.title + " - Tech Innovators Club";
  box.innerHTML = `
    <div class="detail-layout">
      <div>
        <img class="card-img" style="border-radius:10px;margin-bottom:1rem" src="${getImage(e)}" alt="${e.title}">
        <span class="tag ${e.category}">${e.category}</span>
        <h1>${e.title}</h1>
        <p>${e.desc}</p>
        <h2>What you will get</h2>
        <ul><li>Practical, beginner-friendly content</li><li>Certificate of attendance</li><li>A chance to meet club mentors</li></ul>
      </div>
      <aside class="panel">
        <ul class="info-list">
          <li><b>Date</b>${formatDate(e.date)}</li><li><b>Time</b>${e.time}</li>
          <li><b>Location</b>${e.location}</li><li><b>Speaker / host</b>${e.speaker}</li>
          <li><b>Available seats</b>${e.seats}</li>
        </ul>
        <a class="btn btn-amber" href="register.html?id=${e.id}">Register for this event</a>
        <p style="margin-top:1rem"><a href="events.html">← Back to all events</a></p>
      </aside>
    </div>`;
}

/* ---------- 7. Page: Members (search by name or role) ---------- */
function renderMembers() {
  const search = $("#memberSearch"), list = $("#membersList");
  function update() {
    const q = search.value.trim().toLowerCase();
    const result = MEMBERS.filter(m => (m.name + " " + m.role).toLowerCase().includes(q));
    list.innerHTML = result.length ? result.map(m => `
      <article class="card member"><div class="card-body">
        ${m.photo ? `<img class="avatar" src="${m.photo}" alt="${m.name}">` : `<div class="avatar" aria-hidden="true">${initials(m.name)}</div>`}
        <h3>${m.name}</h3><span class="tag">${m.role}</span><span class="meta">${m.level}</span><p>${m.bio}</p>
      </div></article>`).join("") : `<p class="empty">No member matches "${search.value}".</p>`;
  }
  search.addEventListener("input", update);
  update();
}

/* ---------- 8. Page: Projects (filter by status) ---------- */
function renderProjects() {
  const list = $("#projectsList");
  function show(status) {
    const result = PROJECTS.filter(p => status === "all" || p.status === status);
    list.innerHTML = result.map(p => `
      <article class="card"><div class="card-body">
        <span class="tag ${p.status}">${p.status}</span><h3>${p.title}</h3><p>${p.desc}</p>
        <p class="meta">Team: ${p.team}</p>
        <div class="progress" role="progressbar" aria-valuenow="${p.progress}" aria-valuemin="0" aria-valuemax="100"><div style="width:${p.progress}%"></div></div>
        <span class="meta">${p.progress}% complete</span>
      </div></article>`).join("");
  }
  setupChips("#projectChips", show);
  show("all");
}

/* Generic filter buttons: marks the clicked chip active and calls onChange(value) */
function setupChips(selector, onChange) {
  const wrap = $(selector);
  wrap.addEventListener("click", (ev) => {
    const chip = ev.target.closest(".chip");
    if (!chip) return;
    wrap.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    onChange(chip.dataset.value);
  });
}

/* ---------- 9. Page: Gallery (filter + lightbox) ---------- */
function renderGallery() {
  const grid = $("#galleryGrid"), dialog = $("#lightbox");
  function show(category) {
    const items = GALLERY.filter(g => category === "all" || g.category === category);
    grid.innerHTML = items.map((g, i) => `
      <button class="card gallery-item" data-index="${GALLERY.indexOf(g)}" aria-label="Open photo: ${g.title}">
        <img class="card-img" src="${getImage(g)}" alt="${g.title}">
        <span class="card-body"><strong>${g.title}</strong><span class="meta">${g.category}</span></span>
      </button>`).join("");
  }
  setupChips("#galleryChips", show);
  grid.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".gallery-item");
    if (!btn) return;
    const g = GALLERY[btn.dataset.index];
    $("#lightboxImg").src = getImage(g);
    $("#lightboxImg").alt = g.title;
    $("#lightboxCaption").textContent = g.title + " (" + g.category + ")";
    dialog.showModal();
  });
  $("#lightboxClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (ev) => { if (ev.target === dialog) dialog.close(); }); // click outside closes
  show("all");
}

/* ---------- 10. Page: About (FAQ accordion) ---------- */
function renderAbout() {
  $("#faqList").innerHTML = FAQS.map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
}

/* ---------- 11. Start-up: run what the current page needs ---------- */
const PAGE_RENDERERS = {
  home: renderHome, events: renderEvents, "event-details": renderEventDetails,
  members: renderMembers, projects: renderProjects, gallery: renderGallery, about: renderAbout
};

document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  const run = PAGE_RENDERERS[document.body.dataset.page];
  if (run) run();
});
