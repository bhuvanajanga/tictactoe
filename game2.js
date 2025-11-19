const boxEls = document.querySelectorAll('.box');
const statusEl = document.querySelector('.status');
const restartBtnEl = document.querySelector('.restartBtn');

let x = "<img src='X.png'>";
let o = "<img src='O.png'>";

// Winning combinations
const win = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

let options = ["","","","","","","","",""];
let currentPlayer = x;
let player = "X";
let running = false;

init();

function init() {
  boxEls.forEach(box => box.addEventListener('click', boxClick));
  restartBtnEl.addEventListener('click', restartGame);
  statusEl.textContent = `Now "${player}" Turn`;
  running = true;
}

function boxClick(e) {
  const box = e.target.closest(".box");  // Fix for image click
  const index = box.dataset.index;

  if (options[index] !== "" || !running) {
    return;
  }

  updateBox(box, index);
  checkWinner();
}

function updateBox(box, index) {
  options[index] = player;
  box.innerHTML = currentPlayer;
}

function changePlayer() {
  player = (player === "X") ? "O" : "X";
  currentPlayer = (currentPlayer === x) ? o : x;
  statusEl.textContent = `Now "${player}" Turn`;
}

function restartGame() {
  options = ["","","","","","","","",""];
  currentPlayer = x;
  player = "X";
  running = true;
  statusEl.textContent = `Now "${player}" Turn`;
  restartBtnEl.textContent = "Restart 🔁";

  boxEls.forEach(box => {
    box.innerHTML = "";
    box.classList.remove('win');
  });
}

function checkWinner() {
  let isWon = false;

  for (let i = 0; i < win.length; i++) {
    const [a, b, c] = win[i];

    if (options[a] && options[a] === options[b] && options[a] === options[c]) {
      isWon = true;

      boxEls[a].classList.add('win');
      boxEls[b].classList.add('win');
      boxEls[c].classList.add('win');
    }
  }

  if (isWon) {
    statusEl.textContent = `Hurrah...! "${player}" Won 🕺`;
    running = false;
    restartBtnEl.textContent = "Play Again 😉";
  } 
  else if (!options.includes("")) {
    statusEl.textContent = `Oops..! Game Draw..!`;
    running = false;
    restartBtnEl.textContent = "Play Again 😉";
  } 
  else {
    changePlayer();
  }
}
