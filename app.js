let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn');
let newGameBtn = document.querySelector('#new-btn');
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');

let turn0 = true; // true = X turn, false = O turn
let count = 0; 

const winPatterns = [
    [0, 1, 2], // Row 1
    [0, 3, 6], // Column 1
    [0, 4, 8], // Diagonal from top-left to bottom-right
    [1, 4, 7], // Column 2
    [2, 5, 8], // Column 3
    [2, 4, 6],  // Diagonal from top-right to bottom-left
    [3, 4, 5], // Row 2
    [6, 7, 8], // Row 3 
];

const resetGame = () => {
    turn0 = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if(turn0){ 
            //turn0
        box.innerText = "0" ;
        box.style.color = "green";
        turn0 = false;
        } else {

            box.innerText = "X";
            box.style.color = "red";
            turn0 = true;
        }
        box.disabled = true;
        count++;

       let isWinner = checkWinner();

       if (count === 9 && !isWinner) {
        gameDraw();
       }
    });
});

const gameDraw = () => {
    msg.innerText = "Game was a Draw.";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

 const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
 };

 const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
 };

const showWinnerMsg = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinnerMsg(pos1Val);
                return true;
            }
        }
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);  