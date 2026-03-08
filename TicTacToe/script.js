const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const resultScreen = document.getElementById("resultScreen");
const resultText = document.getElementById("resultText");
const newGameBtn = document.getElementById("newGame");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [

[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]

];

cells.forEach(cell => cell.addEventListener("click", handleClick));

newGameBtn.addEventListener("click", restartGame);

function handleClick(){

const index = this.dataset.index;

if(board[index] !== "" || !gameActive) return;

board[index] = currentPlayer;

this.textContent = currentPlayer;

checkWinner();

}

function checkWinner(){

for(let pattern of winPatterns){

const [a,b,c] = pattern;

if(board[a] && board[a] === board[b] && board[a] === board[c]){

gameActive = false;

resultText.textContent =
(currentPlayer === "X" ? "Player 1 Wins 🎉" : "Player 2 Wins 🎉");

resultScreen.style.visibility = "visible";

return;

}

}

if(!board.includes("")){

gameActive = false;

resultText.textContent = "It's a Draw 🤝";

resultScreen.style.visibility = "visible";

return;

}

currentPlayer = currentPlayer === "X" ? "O" : "X";

statusText.textContent =
(currentPlayer === "X" ? "Player 1" : "Player 2") + "'s Turn (" + currentPlayer + ")";

}

function restartGame(){

board = ["","","","","","","","",""];
gameActive = true;
currentPlayer = "X";

cells.forEach(cell => cell.textContent = "");

statusText.textContent = "Player 1's Turn (X)";

resultScreen.style.visibility = "hidden";

}