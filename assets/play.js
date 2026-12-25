// One of the five is the impostor. Each catch hides them again.
const hero = document.querySelector(".hero");
const people = document.querySelector(".people");
const verdict = document.querySelector(".verdict");
const buttons = [...people.querySelectorAll("button")];
let impostor = Math.floor(Math.random() * buttons.length);

people.addEventListener("click", ({ target }) => {
  const picked = buttons.indexOf(target.closest("button"));
  if (picked < 0) return;
  const face = buttons[picked].querySelector("svg");
  people.querySelectorAll("svg").forEach((svg) => svg.classList.remove("masked", "no"));
  const caught = picked === impostor;
  verdict.textContent = `${buttons[picked].getAttribute("aria-label")}: ${caught ? people.dataset.yes : people.dataset.no}`;
  hero.classList.toggle("caught", caught);
  void face.getBoundingClientRect(); // Lets the head shake again on a second tap.
  face.classList.add(caught ? "masked" : "no");
  if (caught) impostor = (picked + 1 + Math.floor(Math.random() * (buttons.length - 1))) % buttons.length;
});

// Everyone in the hero keeps an eye on the pointer.
hero.addEventListener("pointermove", ({ clientX, clientY }) => {
  for (const svg of people.querySelectorAll("svg")) {
    const box = svg.getBoundingClientRect();
    const x = clientX - box.left - box.width / 2;
    const y = clientY - box.top - box.height * 0.42;
    const reach = Math.max(Math.hypot(x, y), 60);
    svg.style.setProperty("--x", `${(x / reach) * 3.6}px`);
    svg.style.setProperty("--y", `${(y / reach) * 5}px`);
  }
});

// Shows what the impostor would see with each kind of hint.
document.querySelector("fieldset").addEventListener("change", ({ target }) => {
  document.querySelector(".given").textContent = target.value;
});

// The players speak once the step scrolls into view.
const talk = document.querySelector(".talk");
talk.classList.add("waiting");
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  talk.classList.remove("waiting");
  observer.disconnect();
}, { threshold: 0.6 }).observe(talk);
