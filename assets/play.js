// One of the five is the impostor. Each catch hides them again.
const people = document.querySelector(".people");
const verdict = document.querySelector(".verdict");
const buttons = [...people.querySelectorAll("button")];
let impostor = Math.floor(Math.random() * buttons.length);

people.addEventListener("click", ({ target }) => {
  const picked = buttons.indexOf(target.closest("button"));
  if (picked < 0) return;
  buttons.forEach((button) => button.querySelector("svg").classList.remove("masked"));
  const caught = picked === impostor;
  verdict.textContent = `${buttons[picked].getAttribute("aria-label")}: ${caught ? people.dataset.yes : people.dataset.no}`;
  if (!caught) return;
  buttons[picked].querySelector("svg").classList.add("masked");
  impostor = (picked + 1 + Math.floor(Math.random() * (buttons.length - 1))) % buttons.length;
});

// Shows what the impostor would see with each kind of hint.
document.querySelector("fieldset").addEventListener("change", ({ target }) => {
  document.querySelector(".given").textContent = target.value;
});
