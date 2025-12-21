"use strict";

import { GameController } from "./script.js";

// const once = {
//   once: true,
// };

const setNameButton = document.querySelector("#set-name-button");
let nameOne = undefined;
let nameTwo = undefined;

const game = GameController(nameOne, nameTwo);

setNameButton.addEventListener("click", () => {
  nameOne = document.querySelector("#player-one-name").value.trim();
  nameTwo = document.querySelector("#player-two-name").value.trim();

  if (nameOne === "") {
    nameOne = "Player One";
  }
  if (nameTwo === "") {
    nameTwo = "Player Two";
  }

  game.setPlayerNames(nameOne, nameTwo);
  message.textContent = `${game.getActivePlayer().name}'s turn`;
});

const message = document.querySelector(".message");
message.textContent = game.passGameMessage();

const pieces = document.querySelectorAll(".container button");
pieces.forEach((button) => {
  button.addEventListener(
    "click",
    function () {
      // console.log(typeof button.id);
      const coordinates = button.id.split("");
      const row = coordinates[0];
      const column = coordinates[1];

      button.textContent = game.getActivePlayer().token;

      game.playRound(parseInt(row), parseInt(column));
      message.textContent = game.passGameMessage();

      if (game.isGameOver()) {
        // pieces.forEach((button) => (button.disabled = true));
        pieces.forEach((button) => (button.style.pointerEvents = "none"));
        gameOverMessage.textContent = "Refresh to start a new game.";
      }
    },
    { once: true }
  );
});

const reset = document.querySelector("#reset");
reset.addEventListener("click", () => {
  window.location.reload();
});

const gameOverMessage = document.querySelector(".gameOverMessage");
