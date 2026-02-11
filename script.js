const Gameboard = ( function() {
  const gameboard = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => gameboard;

   const placeMark = (index, symbol) => {
    if(gameboard[index] === "") {
      gameboard[index] = symbol;
      return true;
    } else {
      return false;
    }
  };

  const reset = () => {
    for (let i = 0; i < gameboard.length; i++) {
      gameboard[i] = "";
    };
  };
  return {getBoard, placeMark, reset};
})();

const gameController = (function() {

  const winCondition = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ]

  const checkWin = function (board){
    for (let i = 0; i < winCondition.length; i++) {
      const condition = winCondition[i];
      const cellA = board[condition[0]];
      const cellB = board[condition[1]];
      const cellC = board[condition[2]];

      if (cellA === "" || cellB === "" || cellC === "") {
        continue;
      }
      else if (cellA === cellB && cellB === cellC) {
        return true;
      }
    }
    return false;
  }

  const checkTie = function (board) {
    if (checkWin(board)) {
        return false;
      } 
    for (let i = 0; i < board.length; i++) {
      if (board[i] === "") {
        return false;
      }
    }
    return true;
  }
  return { checkWin, checkTie }
});

const display = (function ( ) {
  const container = document.querySelector(".container");

  function screenDisplay() {
    container.textContent = "";
    
    for (let i = 0; i < Gameboard.getBoard().length; i++) {
      const box = document.createElement("div");
      box.dataset.index = i;
      box.textContent = Gameboard.getBoard()[i];
      box.className = "box"; 
      box.addEventListener("click", clickEvent);
      container.appendChild(box);
    }
  }
 
  return {screenDisplay}
})();

let currentPlayer = "X";
let flag = true;

function clickEvent(event){
  if (!flag) return;

  const clickedBox =  Number(event.target.dataset.index);
  if (Gameboard.placeMark(clickedBox, currentPlayer)) {
    display.screenDisplay();
    if(gameController().checkWin(Gameboard.getBoard())) {
      flag = false;
      return flag;
    } 
    else if(gameController().checkTie(Gameboard.getBoard())) {
      flag = false;
      return flag;
    } else {
      currentPlayer = (currentPlayer === "X") ? "O" : "X";
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("playerName");
  const form = document.getElementById("nameForm");

  dialog.showModal();
})
display.screenDisplay();