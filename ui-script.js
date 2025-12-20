"use strict";

import { game } from "./script.js";

const pieces = document.querySelectorAll(".container button");

// const once = {
//   once: true,
// };

const message = document.querySelector(".message");
message.textContent = game.passGameMessage();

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
        pieces.forEach((button) => (button.disabled = true));
        // pieces.forEach((button) => (button.style.pointerEvents = "none"));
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
