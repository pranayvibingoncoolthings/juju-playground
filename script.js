const button = document.getElementById("jujuButton");
const result = document.getElementById("result");

const upgrades = [
  "Instant flavour unlocked 🔥",
  "Boring food defeated 😈",
  "Meal upgraded to 10/10 💥",
  "Tiny magic activated ✨"
];

button.addEventListener("click", () => {
  const random = upgrades[Math.floor(Math.random() * upgrades.length)];
  result.textContent = random;
});
