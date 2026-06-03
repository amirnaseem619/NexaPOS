// ── Navbar scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ── Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal,.reveal-left,.reveal-right")
  .forEach((el) => observer.observe(el));

// ── Counter animation
function animateCount(el, target) {
  const isLarge = target > 1000;
  const duration = 1800;
  const start = performance.now();
  const update = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(eased * target);
    if (target >= 1000000) el.textContent = (val / 1000000).toFixed(1) + "M+";
    else if (target >= 1000)
      el.textContent = (val / 1000).toFixed(target === 99 ? 0 : 0) + "K+";
    else el.textContent = val + (target === 99 ? "%" : "");
    if (target === 99) el.textContent = Math.round(eased * target) + "%";
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
const counterObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = "1";
        animateCount(e.target, parseInt(e.target.dataset.count));
      }
    });
  },
  { threshold: 0.5 },
);
document
  .querySelectorAll("[data-count]")
  .forEach((el) => counterObs.observe(el));

// ── Bar chart animation on scroll
const barObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll(".bar").forEach((bar, i) => {
          bar.style.animationDelay = i * 0.05 + "s";
        });
      }
    });
  },
  { threshold: 0.3 },
);
document.querySelectorAll(".mini-chart").forEach((el) => barObs.observe(el));

// ── Stagger feature cards
document.querySelectorAll(".feature-card").forEach((card, i) => {
  card.style.transitionDelay = i * 0.05 + "s";
});

// ── Hamburger (mobile)
document.getElementById("hamburger").addEventListener("click", function () {
  this.classList.toggle("open");
});

// ── Smooth parallax on hero bg blobs
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) heroBg.style.transform = `translateY(${y * 0.3}px)`;
});
