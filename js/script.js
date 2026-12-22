const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

// поява блоків під час прокручування
if (!reduceMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ефект друкування посади
const role = document.querySelector("[data-type]");
const roleText = role.textContent;
let timer;
if (!reduceMotion) {
  let i = 0;
  role.textContent = "";
  role.classList.add("typing");
  timer = setInterval(() => {
    role.textContent = roleText.slice(0, ++i);
    if (i >= roleText.length) {
      clearInterval(timer);
      role.classList.remove("typing");
    }
  }, 55);
}

// смуга прогресу та кнопка «нагору»
const progress = document.querySelector(".progress");
const toTop = document.querySelector(".to-top");
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  toTop.classList.toggle("show", scrollY > 500);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 3D-нахил карток проєктів за курсором
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--x", `${x * 100}%`);
      card.style.setProperty("--y", `${y * 100}%`);
      card.style.transform = `perspective(600px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg)`;
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  });
}

// друк / збереження в PDF: показуємо повну посаду
addEventListener("beforeprint", () => {
  clearInterval(timer);
  role.textContent = roleText;
  role.classList.remove("typing");
});
document.querySelector("[data-print]").addEventListener("click", () => print());
