const wheel = document.getElementById("wheel");
const button = document.getElementById("spin-button");

const firstResult = document.getElementById("first-result");
const secondResult = document.getElementById("second-result");
const fortune = document.getElementById("fortune");
const bookHint = document.getElementById("book-hint");
const firstImage = document.getElementById("first-image");
const secondImage = document.getElementById("second-image");

const imageFiles = [
  "elusive-cat.png",
  "silver-windmill.png",
  "fleur-de-lis.png",
  "moon-beetle.png",
  "golden-dog.png",
  "magicians-chalice.png",
  "angel.png",
  "infinite-hagelslag.png"
];
const symbols = [
  "Elusive Cat",
  "Silver Windmill",
  "Fleur-de-lis",
  "Moon Beetle",
  "Golden Dog",
  "Magician's Chalice",
  "Angel",
  "Infinite Hagelslag"
];

let rotation = 0;
let selectedSymbols = [];
let spinning = false;

function spin() {
  if (selectedSymbols.length === 2) {
  selectedSymbols = [];
  firstResult.textContent = "";
  secondResult.textContent = "";
  fortune.textContent = "";
  bookHint.textContent = "";
  firstImage.classList.remove("visible");
  secondImage.classList.remove("visible");
  button.textContent = "Spin";
}

  spinning = true;
  button.disabled = true;

  const selected = Math.floor(Math.random() * 8);
  const sectorAngle = selected * 45 + 22.5;
  const target = (360 - sectorAngle + 360) % 360;
  const current = rotation % 360;
  const adjustment = (target - current + 360) % 360;

  // Five full turns, always clockwise, with the same five-second duration.
  rotation += 360 * 5 + adjustment;
  wheel.style.transform = `rotate(${rotation}deg)`;

  window.setTimeout(() => {
    selectedSymbols.push(selected);
    const symbolName = symbols[selected];

    if (selectedSymbols.length === 1) {
      firstImage.src = "images/" + imageFiles[selected];
      firstImage.classList.add("visible");
      firstResult.innerHTML = 'First symbol: <strong>' + symbolName + '</strong>';
      secondResult.textContent = "Spin again for the second symbol";
      button.textContent = "Spin again";
        } else {
      secondImage.src = "images/" + imageFiles[selected];
      secondImage.classList.add("visible");

      secondResult.innerHTML = 'Second symbol: <strong>' + symbolName + '</strong>';

      // Row = first symbol; column = second symbol.
      // This produces a unique number from 1 to 64.
      const first = selectedSymbols[0];
      const second = selectedSymbols[1];
      const number = first * 8 + second + 1;

      fortune.textContent = String(number).padStart(2, "0");
      bookHint.textContent = "Find your fortune in the book";
      button.textContent = "New reading";
    }

    spinning = false;
    button.disabled = false;
  }, 5000);
}

button.addEventListener("click", spin);
