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