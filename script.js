

function getComputerChoice(){
    prob = Math.random();
    if (prob < 0.3)
        return "rock";
    else if (prob > 0.3 && prob < 0.7)
        return "paper";
    else
        return "scissors";
};

function getHumanChoice(){
    return (prompt("Your choice: ").toLowerCase())
};



function playGame(n){
    let humanScore = 0;
    let computerScore = 0;
    for(i = 0; i < n; i++){
        
        Human = getHumanChoice();
        Computer = getComputerChoice();
        
        console.log(Human);
        console.log(Computer);
        
        function playRound(humanChoice, computerChoice){
            switch(Human + "-" + Computer){
                case "rock-rock":
                case "paper-paper":
                case "scissors-scissors":
                    console.log("It's a tie!");
                    break;
                        
                case "paper-rock":
                case "scissors-paper":
                case "rock-scissors":
                    console.log("You Win!");
                    humanScore++;
                    break;
                                    
                case "rock-paper":
                case "paper-scissors":
                case "scissors-rock":
                    console.log("Computer Wins!");
                    computerScore++;
                    break;
                }   
        }
        
        playRound(Human, Computer); 
    }
    
    if (humanScore > computerScore){
        console.log("Congratulations!");
        console.log("Your Score: " + humanScore);
        console.log("Computers score: " + computerScore);}
        else{ 
            console.log("Try again next time!");
            console.log("Your Score: " + humanScore);
            console.log("Computers score: " + computerScore);}
            
    }

playGame(parseInt(prompt("Enter number of rounds: ")));