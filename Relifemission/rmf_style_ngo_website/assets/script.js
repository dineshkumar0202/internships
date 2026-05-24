/**
 * Theme toggle (dark / light) using Tailwind's 'dark' class on <html>
 */
const themeStorageKey = "rmf-theme";
const root = document.documentElement;
const fabToggle = document.getElementById("themeToggleFab");

function applyTheme(theme) {
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

function getPreferredTheme() {
  const stored = localStorage.getItem(themeStorageKey);
  if (stored === "dark" || stored === "light") return stored;
  // Fallback to system preference
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

// Initialise theme on page load
applyTheme(getPreferredTheme());

// Toggle on button click
if (fabToggle) {
  fabToggle.addEventListener("click", () => {
    const current = root.classList.contains("dark") ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(themeStorageKey, next);
  });
}

// Mobile navigation toggle
const mobileToggle = document.getElementById("mobileNavToggle");
const mobileNav = document.getElementById("mobileNav");
const iconMenu = document.getElementById("iconMenu");
const iconClose = document.getElementById("iconClose");

if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener("click", () => {
    const isOpen = mobileNav.style.maxHeight && mobileNav.style.maxHeight !== "0px";
    if (isOpen) {
      mobileNav.style.maxHeight = "0px";
      iconMenu.classList.remove("hidden");
      iconClose.classList.add("hidden");
    } else {
      mobileNav.style.maxHeight = mobileNav.scrollHeight + "px";
      iconMenu.classList.add("hidden");
      iconClose.classList.remove("hidden");
    }
  });

  // Close mobile nav when clicking a link
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.style.maxHeight = "0px";
      iconMenu.classList.remove("hidden");
      iconClose.classList.add("hidden");
    });
  });
}

// Scroll-based fade-up animation with IntersectionObserver
const fadeElements = document.querySelectorAll(".fade-up");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  fadeElements.forEach((el) => observer.observe(el));
} else {
  // Fallback: show everything
  fadeElements.forEach((el) => el.classList.add("visible"));
}

// Set current year in footer
const yearSpan = document.getElementById("yearSpan");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}