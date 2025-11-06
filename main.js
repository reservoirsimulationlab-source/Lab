/* ===========================================
   ReSim Lab – main.js (v2.1)
   Navigation • Carousel • Theme • Animations
=========================================== */

// ===== Smooth Scroll & Active Nav =====
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    if (pageYOffset >= sectionTop) current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) link.classList.add("active");
  });
});

// ===== Mobile Nav Toggle =====
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

navToggle?.addEventListener("click", () => {
  nav.classList.toggle("open");
  navToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

// ===== Dark Mode Toggle =====
const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";
});
if (savedTheme === "dark") themeToggle.textContent = "☀️";

// ===== Back to Top Button =====
const backToTop = document.createElement("button");
backToTop.className = "back-to-top";
backToTop.innerHTML = "↑";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Reveal-on-Scroll Animation =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal, .card, .news-card").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

// ===== News Carousel =====
const carousel = document.querySelector(".carousel-track");
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");
const dotsContainer = document.querySelector(".carousel-dots");

if (carousel) {
  const cards = carousel.querySelectorAll(".news-card");
  let index = 0;

  // Create dots dynamically
  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    if (i === 0) dot.classList.add("active");
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll("button");

  function updateCarousel() {
    const cardWidth = cards[0].offsetWidth + 16; // card width + gap
    carousel.scrollTo({ left: index * cardWidth, behavior: "smooth" });
    dots.forEach((d) => d.classList.remove("active"));
    dots[index].classList.add("active");
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + cards.length) % cards.length;
    updateCarousel();
  });
  nextBtn.addEventListener("click", () => {
    index = (index + 1) % cards.length;
    updateCarousel();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      updateCarousel();
    });
  });

  // Swipe support for touch devices
  let startX = 0;
  carousel.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));
  carousel.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextBtn.click();
    if (endX - startX > 50) prevBtn.click();
  });

  // Auto-rotate every 6 seconds
  setInterval(() => {
    index = (index + 1) % cards.length;
    updateCarousel();
  }, 6000);
}

// ===== Smooth Anchor Scroll =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      nav.classList.remove("open");
      navToggle.textContent = "☰";
    }
  });
});
