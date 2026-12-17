const screens = [
  ["farm", "Home", "Riverbend Farm dashboard showing stock numbers and monthly cash flow"],
  ["animals", "Animals", "Animal groups including 18 dairy cows and 150 laying hens"],
  ["production", "Production", "Production log with eggs and milk from two groups"],
  ["money", "Money", "Money entries for feed purchases and egg sales"],
  ["analysis", "Analysis", "Financial analysis with date filters and income totals"],
];

const screenImage = document.querySelector("#screen");
const caption = document.querySelector(".tour figcaption");
const [previous, next] = caption.querySelectorAll("button");
let current = 0;

function showScreen(delta) {
  current = (current + delta + screens.length) % screens.length;
  const [image, label, description] = screens[current];
  screenImage.src = `./images/${image}.png`;
  screenImage.alt = description;
  caption.querySelector("span").textContent = `${label} · ${current + 1} of ${screens.length}`;
}

previous.addEventListener("click", () => showScreen(-1));
next.addEventListener("click", () => showScreen(1));
caption.hidden = false;
