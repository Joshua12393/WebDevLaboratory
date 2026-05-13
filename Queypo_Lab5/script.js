const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#restart-button");
let winnerPopUp = document.querySelector("#winner-pop-up");
let turnX = true;

const winCombos = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

//function ( () => {} );
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.textContent === "") {
            box.textContent = turnX ? "X" : "O";
            turnX = !turnX;
            checkWin();
        }
    });
});

function checkWin() {
    winCombos.forEach((combo) => {
        const [a, b, c] = combo;
        if (boxes[a].textContent && boxes[a].textContent === boxes[b].textContent && boxes[a].textContent === boxes[c].textContent) {
            alert(`${boxes[a].textContent} wins!`);
            resetGame();
        }
    });
}

resetBtn.addEventListener("click", resetGame);

function resetGame() {
    boxes.forEach((box) => {
        box.textContent = "";
    });
    turnX = true;
}


