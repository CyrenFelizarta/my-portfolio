// ==============================
// Helpers
// ==============================
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ==============================
// Year in footer
// ==============================
$("#year").textContent = new Date().getFullYear();

// ==============================
// Mobile menu
// ==============================
const burger = $("#burger");
const nav = $("#nav");

burger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(isOpen));
});

$$(".nav-link").forEach(a => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });
});

// Close menu if user clicks outside (mobile)
document.addEventListener("click", (e) => {
  if (!nav.classList.contains("open")) return;
  const clickedInside = nav.contains(e.target) || burger.contains(e.target);
  if (!clickedInside) {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
});

// ==============================
// Active nav link on scroll
// ==============================
const sections = ["about", "skills", "projects", "contact"].map(id => document.getElementById(id));
const navLinks = $$(".nav-link");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
  });
}, { root: null, threshold: 0.5 });

sections.forEach(s => observer.observe(s));

// ==============================
// Copy email buttons
// ==============================
function copyEmail() {
  const email = $("#emailText").textContent.trim();
  navigator.clipboard.writeText(email)
    .then(() => showToast("Email copied to clipboard ✅"))
    .catch(() => showToast("Copy failed — please copy manually."));
}

$("#copyEmailBtn").addEventListener("click", copyEmail);
$("#copyEmailBtn2").addEventListener("click", copyEmail);

// ==============================
// Project filter + search
// ==============================
const filterBtns = $$("#filters .filter");
const projectCards = $$("#projectGrid .project");
const projectSearch = $("#projectSearch");

let activeFilter = "all";

function applyProjectFilters() {
  const q = projectSearch.value.trim().toLowerCase();

  projectCards.forEach(card => {
    const tags = card.dataset.tags || "";
    const text = card.innerText.toLowerCase();

    const matchesFilter = activeFilter === "all" || tags.includes(activeFilter);
    const matchesSearch = !q || text.includes(q);

    card.style.display = (matchesFilter && matchesSearch) ? "" : "none";
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    applyProjectFilters();
  });
});

projectSearch.addEventListener("input", applyProjectFilters);

// ==============================
// Contact form demo submit
// ==============================
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const message = $("#message").value.trim();

  if (!name || !email || !message) {
    showToast("Please fill out all fields.");
    return;
  }

  // Demo success
  e.target.reset();
  showToast("Message saved (demo). Thanks! ✅");
});

