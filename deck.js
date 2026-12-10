const deck = document.querySelector("#deck");
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const counter = document.querySelector("#counter");

let current = 0;
let wheelLocked = false;

function goTo(index) {
  const target = Math.max(0, Math.min(slides.length - 1, index));
  slides[target].scrollIntoView({ behavior: "smooth", inline: "start" });
}

function update(index) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === current);
  });
  counter.textContent = `${current + 1} / ${slides.length}`;
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
}

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) update(slides.indexOf(visible.target));
  },
  { root: deck, threshold: [0.55, 0.75, 0.95] },
);

slides.forEach((slide) => observer.observe(slide));

previous.addEventListener("click", () => goTo(current - 1));
next.addEventListener("click", () => goTo(current + 1));

dots.forEach((dot) => {
  dot.addEventListener("click", () => goTo(Number(dot.dataset.slide)));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") goTo(current - 1);
  if (event.key === "ArrowRight" || event.key === " ") {
    event.preventDefault();
    goTo(current + 1);
  }
});

deck.addEventListener(
  "wheel",
  (event) => {
    if (Math.abs(event.deltaY) < Math.abs(event.deltaX) || Math.abs(event.deltaY) < 8) return;
    event.preventDefault();
    if (wheelLocked) return;
    wheelLocked = true;
    goTo(current + (event.deltaY > 0 ? 1 : -1));
    window.setTimeout(() => {
      wheelLocked = false;
    }, 650);
  },
  { passive: false },
);

update(0);
