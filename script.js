const gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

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
        console.log(winner + " venceu!");
        gameOver = true;
        return;
    }

    else if (!gameBoard.includes("")) {
        console.log("Empate!")
        gameOver = true;
        return;
    }

    switchPlayer();
    console.log(gameBoard);
};

//Apagar as divs "block" e fazer dentro do playTurn para pegar o array e para cada elemento (foreach) criar uma div com a classe "block" (vai atualizar sempre que a função correr e vai colocar 9 divs com o conteúdo do array)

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

playTurn(0); // X
playTurn(3); // O
playTurn(1); // X
playTurn(4); // O
playTurn(2); // X ganha

checkWinner();