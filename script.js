"use strict";
// import { nameOne, nameTwo } from "./ui-script.js";

function GameBoard() {
  const row = 3;
  const colums = 3;

  const board = [];

  for (let i = 0; i < row; i++) {
    board[i] = [];

    for (let j = 0; j < colums; j++) {
      board[i].push(Cell());
    }
  }

  const getBoard = () => board;

  const dropToken = (row, column, player) => {
    if (
      !Number.isInteger(row) ||
      !Number.isInteger(column) ||
      row < 0 ||
      row > 2 ||
      column < 0 ||
      column > 2
    ) {
      console.log("Out of boundary! Input integer 0/1/2 for row and column.");
      return false;
    }

    if (board[row][column].getValue() === "") {
      board[row][column].addToken(player);
      return true;
    } else {
      console.log("This cell is already taken!");
      return false;
    }
  };

  const printBoard = () => {
    const boardWithCellValues = board.map((row) =>
      row.map((cell) => cell.getValue())
    );
    console.table(boardWithCellValues);
  };

  return { getBoard, dropToken, printBoard };
}

function Cell() {
  let value = "";

  const addToken = (player) => {
    value = player;
  };

  const getValue = () => value;

  return {
    addToken,
    getValue,
  };
}

export function GameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {
  let gameOver = false;
  const isGameOver = () => gameOver;

  const board = GameBoard();

  const players = [
    {
      name: playerOneName,

      token: "X",
    },
    {
      name: playerTwoName,

      token: "O",
    },
  ];

  const setPlayerNames = (name1, name2) => {
    players[0].name = name1;
    players[1].name = name2;
  };

  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn...`);
  };

  // prettier-ignore
  const winARRAY = [
      //row
      [[0,0], [0,1],[0,2]],
      [[1,0], [1,1],[1,2]],
      [[2,0], [2,1],[2,2]],

      //colunm
      [[0,0],[1,0],[2,0]],
      [[0,1],[1,1],[2,1]],
      [[0,2],[1,2],[2,2]],

      //dignose
      [[0,0],[1,1],[2,2]],
      [[0,2],[1,1],[2,0]],

    ]

  const isEmpty = (cell) => {
    return cell.getValue() === "";
  };

  const rowHasEmptyCell = (row) => {
    return row.some(isEmpty);
  };

  const checkWinner = () => {
    const currentBoard = board.getBoard();

    for (let i = 0; i < winARRAY.length; i++) {
      let value1 =
        currentBoard[winARRAY[i][0][0]][winARRAY[i][0][1]].getValue();
      let value2 =
        currentBoard[winARRAY[i][1][0]][winARRAY[i][1][1]].getValue();
      let value3 =
        currentBoard[winARRAY[i][2][0]][winARRAY[i][2][1]].getValue();

      if (!(value1 === value2 && value2 === value3 && value1 !== "")) {
        continue;
      } else {
        return true;
      }
    }

    return false;
  };

  let gameMessage = `${getActivePlayer().name}'s turn`;
  // let gameMessage = ``;
  const passGameMessage = () => gameMessage;

  const playRound = (row, column) => {
    if (gameOver) {
      // console.log("GAME OVER. Refresh to start a new game.");
      return;
    }

    // console.log(
    //   `Dropping ${getActivePlayer().name}'s token into (${row}, ${column})`
    // );

    if (board.dropToken(row, column, getActivePlayer().token)) {
      if (!checkWinner()) {
        //check tie
        if (!board.getBoard().some(rowHasEmptyCell)) {
          gameOver = true;
          // console.log("Tie! GAME OVER!");
          gameMessage = "Tie! GAME OVER!";
          board.printBoard();
          return;
        }
        switchPlayerTurn();
        gameMessage = `${getActivePlayer().name}'s turn`;
      } else {
        gameOver = true;
        // console.log(`${getActivePlayer().name} win! GAME OVER!`);
        gameMessage = `${getActivePlayer().name} win! GAME OVER!`;
        board.printBoard();
        return;
      }
      printNewRound();
    }
  };

  printNewRound();

  return {
    playRound,
    getActivePlayer,
    isGameOver,
    passGameMessage,
    setPlayerNames,
  };
}

// export const game = GameController(nameOne, nameTwo);
