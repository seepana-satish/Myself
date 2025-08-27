/* ===== Dark / Light toggle ===== */
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  toggleBtn.textContent = document.documentElement.classList.contains("dark") ? "🌑" : "🌘";
});

/* ===== Mobile menu ===== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));

/* ===== Scroll‑reveal animation ===== */
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.15 }
);
reveals.forEach(el => observer.observe(el));

/* ===== Animated blob background ===== */
const canvas = document.getElementById("blob-canvas");
const ctx = canvas.getContext("2d");
const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
window.addEventListener("resize", resize); resize();

const blobs = Array.from({ length: 30 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: 40 + Math.random() * 60,
  dx: (Math.random() * 2 - 1) * 0.6,
  dy: (Math.random() * 2 - 1) * 0.6
}));

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  blobs.forEach(b => {
    ctx.beginPath();
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    g.addColorStop(0, "rgba(255,255,255,0.25)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    b.x += b.dx; b.y += b.dy;
    if (b.x < -b.r) b.x = canvas.width + b.r;
    if (b.x > canvas.width + b.r) b.x = -b.r;
    if (b.y < -b.r) b.y = canvas.height + b.r;
    if (b.y > canvas.height + b.r) b.y = -b.r;
  });
  requestAnimationFrame(draw);
}
draw();