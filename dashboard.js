document.documentElement.classList.add("js");

const nav = document.querySelector(".side-nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = navLinks.map(link => document.querySelector(link.hash));
const currentSection = document.querySelector("#current-section");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".sidebar") && nav.classList.contains("open")) {
    setMenu(false);
  }
});

matchMedia("(max-width: 810px)").addEventListener("change", () => setMenu(false));

function updateActiveSection() {
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 110) {
      active = section;
    }
  }
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  if (atBottom) active = sections[sections.length - 1];

  navLinks.forEach(link => {
    if (link.hash === "#" + active.id) {
      link.setAttribute("aria-current", "location");
      currentSection.textContent = link.textContent.trim();
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

let updateQueued = false;
window.addEventListener("scroll", () => {
  if (updateQueued) return;
  updateQueued = true;
  requestAnimationFrame(() => {
    updateActiveSection();
    updateQueued = false;
  });
}, { passive: true });
window.addEventListener("resize", updateActiveSection);
window.addEventListener("load", updateActiveSection);
updateActiveSection();

// Keep the text monogram visible if the existing icon CDN is unavailable.
document.querySelectorAll(".tech[data-icon]").forEach(tech => {
  const container = tech.querySelector(".tech-icon");
  const logo = new Image();
  logo.alt = "";
  logo.addEventListener("load", () => container.replaceChildren(logo), { once: true });
  logo.src = "https://cdn.simpleicons.org/" + tech.dataset.icon + "/a8c9ff";
});

document.querySelector("#yr").textContent = new Date().getFullYear();
