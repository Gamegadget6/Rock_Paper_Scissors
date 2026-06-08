//Game scores
let humanScore = 0;
let computerScore = 0;

//Match consists of someone winning by reaching 5 points first
let isMatchDone = false;

//Result declaration
const resultDisplay = document.createElement("p");
const resultDisplayContainer = document.querySelector("div.result");
resultDisplayContainer.appendChild(resultDisplay);

//Score board Display
const scoreBoard = document.createElement("h3");
const scoreBoardContainer = document.querySelector("div.score");
scoreBoardContainer.appendChild(scoreBoard);
scoreBoard.style.display = "none";

//Buttons only playable when round in progress
let isRoundActive = false;

function getComputerChoice(){
    const prob = Math.random();
    if (prob <= 0.3)
        return "rock";
    else if (prob > 0.3 && prob <= 0.7)
        return "paper";
    else
        return "scissors";
};

// Manage buttons and state of the game(active or not)
function playGame(){
    // Resetting the score variables in case user wants to play again
    humanScore = 0;
    computerScore = 0;
    // Reset() didnt toggle it back to false, so unless window reloads this will handle the case of user wanting another match
    isMatchDone = false;
    // Clear out any old text from the previous game
    resultDisplay.textContent = "Make your choice!";
    scoreBoard.textContent = `Player: ${humanScore} | Computer: ${computerScore}`;
    // Show Choice buttons and hide play button 
    choiceContainer.style.display = "flex";
    playRoundButton.style.display = "none";
    // Begin the round(So that choice buttons respond)
    isRoundActive = true;
    // Show the scoreboard
    scoreBoard.style.display = "flex";
}

// PLay Button Initialization(Begins the Game)
const playRoundButton = document.createElement("button");
playRoundButton.textContent = "PLay Round";
playRoundButton.addEventListener("click",() => {
    playGame();
})

const playContainer = document.querySelector("div.playRound");
playContainer.append(playRoundButton);

// Choices for the game
const choiceContainer = document.querySelector("div.gameChoices");

const Rock = document.createElement("button");
const Paper = document.createElement("button");
const Scissors = document.createElement("button");

Rock.textContent = "Rock";
Paper.textContent = "Paper";
Scissors.textContent = "Scissors";

// Set display off as default
choiceContainer.style.display = "none";

choiceContainer.appendChild(Rock);
choiceContainer.appendChild(Paper);
choiceContainer.appendChild(Scissors);

//Event listener for game choice
choiceContainer.addEventListener("click",(event) => {
    if (!isRoundActive)
        return;
    if (event.target.tagName !== "BUTTON") 
        return;
    handleGameChoice(event.target.textContent.toLowerCase());
})

function handleGameChoice(humanChoice){
    const computerChoice = getComputerChoice();
    switch(humanChoice+"-"+computerChoice){
        case "rock-rock":
        case "paper-paper":
        case "scissors-scissors":
            resultDisplay.textContent = "It's a tie!";
            break;
        case "rock-scissors":
        case "paper-rock":
        case "scissors-paper":
            resultDisplay.textContent = `You win! ${humanChoice} beats ${computerChoice}!`;
            humanScore++;
            break;
        case "paper-scissors":
        case "rock-paper":
        case "scissors-rock":
            resultDisplay.textContent = `You lose! ${computerChoice} beats ${humanChoice}!`;
            computerScore++;

    }
    scoreBoard.textContent = `Player: ${humanScore} | Computer: ${computerScore}`;
    Reset();
}

//Reset the game board
function Reset(){
    if (humanScore === 5 || computerScore === 5){
        isMatchDone = true;
    }

    // Announce the grand winner!
    if (isMatchDone){
    if (humanScore === 5) {
        resultDisplay.textContent = "🎉 YOU WON THE MATCH! 🎉";
    } else {
        resultDisplay.textContent = "💀 COMPUTER WON THE MATCH! 💀";
    }
    }

    if(isMatchDone){
        isRoundActive = false;
        choiceContainer.style.display = "none";
        playRoundButton.style.display = "block";
        playRoundButton.textContent = "Play Again?"; // A nice touch!
    }
}
