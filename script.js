const board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const gameBoard = document.getElementById("game-board");
const statusDiv = document.getElementById("status");
const resetBtn = document.getElementById("reset");

function renderBoard() {
  gameBoard.innerHTML = "";
  board.forEach((cell, idx) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.dataset.index = idx;
    cellDiv.textContent = cell;
    cellDiv.addEventListener("click", handleCellClick);
    gameBoard.appendChild(cellDiv);
  });
}

function handleCellClick(e) {
  const idx = e.target.dataset.index;
  if (!gameActive || board[idx]) return;
  board[idx] = currentPlayer;
  renderBoard();
  if (checkWinner()) {
    statusDiv.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
  } else if (board.every((cell) => cell)) {
    statusDiv.textContent = "It's a draw!";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDiv.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWinner() {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // cols
    [0, 4, 8],
    [2, 4, 6], // diags
  ];
  return winPatterns.some((pattern) =>
    pattern.every((idx) => board[idx] === currentPlayer)
  );
}

function resetGame() {
  for (let i = 0; i < 9; i++) board[i] = "";
  currentPlayer = "X";
  gameActive = true;
  statusDiv.textContent = `Player ${currentPlayer}'s turn`;
  renderBoard();
}

resetBtn.addEventListener("click", resetGame);

// Initial render
resetGame();
