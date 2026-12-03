"use strict";

const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

function updateActiveLink() {
  let currentId = "";

  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (!section) return;
  
    if (window.scrollY >= section.offsetTop - 150) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("text-primary", isActive);
    link.classList.toggle("font-bold", isActive);
  });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


const themeButton = document.querySelector("#theme-toggle-button");


if (localStorage.getItem("theme") === "light") {
  document.documentElement.classList.remove("dark");
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

const activeFilterClasses = ["bg-linear-to-r", "from-primary", "to-secondary", "text-white"];
const inactiveFilterClasses = ["bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300"];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // 1) الزرار: شيل الـ active من الكل وحطه على اللي اتضغط
    filterButtons.forEach((btn) => {
      btn.classList.remove(...activeFilterClasses);
      btn.classList.add(...inactiveFilterClasses);
    });
    button.classList.remove(...inactiveFilterClasses);
    button.classList.add(...activeFilterClasses);

    const filter = button.dataset.filter;
    portfolioItems.forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hidden", !show);
    });
  });
});

const track = document.querySelector("#testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.querySelector("#next-testimonial");
const prevBtn = document.querySelector("#prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");

let currentIndex = 0;

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function showSlide(index) {
  const maxIndex = cards.length - getVisibleCount();

  
  if (index > maxIndex) index = 0;
  if (index < 0) index = maxIndex;
  currentIndex = index;

  const cardWidth = cards[0].offsetWidth;
 
  track.style.transform = `translateX(${currentIndex * cardWidth}px)`;

  indicators.forEach((dot, i) => {
    dot.classList.toggle("bg-accent", i === currentIndex);
  });
}

if (track && cards.length) {
  nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));
  prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));

  indicators.forEach((dot) => {
    dot.addEventListener("click", () => showSlide(Number(dot.dataset.index)));
  });

  window.addEventListener("resize", () => showSlide(currentIndex));
  showSlide(0);
}


const settingsToggle = document.querySelector("#settings-toggle");
const settingsSidebar = document.querySelector("#settings-sidebar");
const closeSettings = document.querySelector("#close-settings");
const resetSettings = document.querySelector("#reset-settings");
const fontOptions = document.querySelectorAll(".font-option");
const colorsGrid = document.querySelector("#theme-colors-grid");


function openSidebar() {
  settingsSidebar.classList.remove("translate-x-full");
}
function closeSidebar() {
  settingsSidebar.classList.add("translate-x-full");
}

settingsToggle.addEventListener("click", openSidebar);
closeSettings.addEventListener("click", closeSidebar);


const fontClasses = ["font-alexandria", "font-tajawal", "font-cairo"];

fontOptions.forEach((option) => {
  option.addEventListener("click", () => {
    document.body.classList.remove(...fontClasses);
    document.body.classList.add(`font-${option.dataset.font}`);

    fontOptions.forEach((o) => o.classList.remove("active"));
    option.classList.add("active");
  });
});

const palettes = [
  { primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
  { primary: "#3b82f6", secondary: "#06b6d4", accent: "#8b5cf6" },
  { primary: "#10b981", secondary: "#14b8a6", accent: "#84cc16" },
  { primary: "#f43f5e", secondary: "#fb7185", accent: "#f59e0b" },
  { primary: "#f59e0b", secondary: "#f97316", accent: "#ef4444" },
  { primary: "#06b6d4", secondary: "#3b82f6", accent: "#10b981" },
  { primary: "#8b5cf6", secondary: "#a855f7", accent: "#ec4899" },
  { primary: "#ec4899", secondary: "#d946ef", accent: "#f43f5e" },
];

palettes.forEach((palette) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "w-full h-12 rounded-xl";
  button.style.background = `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`;

  button.addEventListener("click", () => {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", palette.primary);
    root.style.setProperty("--color-secondary", palette.secondary);
    root.style.setProperty("--color-accent", palette.accent);
  });

  colorsGrid.appendChild(button);
});


resetSettings.addEventListener("click", () => {
  const root = document.documentElement;
  root.style.removeProperty("--color-primary");
  root.style.removeProperty("--color-secondary");
  root.style.removeProperty("--color-accent");

  document.body.classList.remove(...fontClasses);
  document.body.classList.add("font-tajawal");
  fontOptions.forEach((o) => o.classList.remove("active"));
});


const scrollTopBtn = document.querySelector("#scroll-to-top");

if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    const show = window.scrollY > 300;
    scrollTopBtn.classList.toggle("opacity-0", !show);
    scrollTopBtn.classList.toggle("invisible", !show);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}