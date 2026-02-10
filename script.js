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
  return {getBoard, placeMark};
})();