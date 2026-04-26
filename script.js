const gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;
let resultMessage = "";
const players = {
    X: "",
    O: ""
};

document.getElementById("start").addEventListener("click", () => {
        players.X = document.getElementById("player1").value || "Player X";
        players.O = document.getElementById("player2").value || "Player O";

        document.getElementById("player1").value = "";
        document.getElementById("player2").value = "";

        render();
});

function makeMove(index, player) {
    if (gameBoard[index] !== "") return false;

    gameBoard[index] = player;
    return true;
};

let currentPlayer = "X"

function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
};

function playTurn(index) {
    if (gameOver) return; 

    const moveMade = makeMove(index, currentPlayer);
    if (!moveMade) return;      

    const winner = checkWinner();

    if (winner) {
        resultMessage = players[winner] + " won!!";
        gameOver = true;
        render();
        return;
    }

    if (!gameBoard.includes("")) {
        resultMessage = "Draw!";
        gameOver = true;
        render();
        return;
    }

    switchPlayer();
    render();
};

function render() {
    const gameArea = document.getElementById("game-area");
    const displayScreen = document.getElementById("display-screen");

    gameArea.innerHTML = "";
    displayScreen.textContent = resultMessage;

    gameBoard.forEach((blockSpace, index) => {
        const div = document.createElement("div");
        div.classList.add("block");

        div.textContent = blockSpace;

        div.addEventListener("click", () => {
            playTurn(index);
        });

        gameArea.appendChild(div);
    });
}

function checkWinner() {
    if (gameBoard[0] === gameBoard[1] &&
        gameBoard[1] === gameBoard[2] &&
        gameBoard[0] !== ""
    ) {
        return gameBoard[0];
    }

    else if (gameBoard[3] === gameBoard[4] &&
        gameBoard[4] === gameBoard[5] &&
        gameBoard[3] !== ""
    ) {
        return gameBoard[3];
    }

    else if (gameBoard[6] === gameBoard[7] &&
        gameBoard[7] === gameBoard[8] &&
        gameBoard[6] !== ""
    ) {
        return gameBoard[6];
    }

    else if (gameBoard[0] === gameBoard[3] &&
        gameBoard[3] === gameBoard[6] &&
        gameBoard[0] !== ""
    ) {
        return gameBoard[0];
    }

    else if (gameBoard[1] === gameBoard[4] &&
        gameBoard[4] === gameBoard[7] &&
        gameBoard[1] !== ""
    ) {
        return gameBoard[1];
    }

    else if (gameBoard[2] === gameBoard[5] &&
        gameBoard[5] === gameBoard[8] &&
        gameBoard[2] !== ""
    ) {
        return gameBoard[2];
    }

    else if (gameBoard[0] === gameBoard[4] &&
        gameBoard[4] === gameBoard[8] &&
        gameBoard[0] !== ""
    ) {
        return gameBoard[0];
    }

    else if (gameBoard[2] === gameBoard[4] &&
        gameBoard[4] === gameBoard[6] &&
        gameBoard[2] !== ""
    ) {
        return gameBoard[2];
    }

    return null;

};

function restart() {
    gameBoard.fill("");
    gameOver = false;
    currentPlayer = "X";
    resultMessage = "";
    render();
}

const restartButton = document.getElementById("restart-button");

restartButton.addEventListener("click", () =>{
    restart();
});


render()