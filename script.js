// function to randomly choose rock, paper or scissors
function getComputerChoice() {
    // generate random number
    const min = Math.ceil(0);
    const max = Math.floor(3);
    const randomNumber = Math.floor(Math.random() * ((max - min) + min));
    
    // return rock, paper or scissors based on random number
    switch (randomNumber) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

// fuction to get the player choice
function getHumanChoice() {
    return prompt("Please choose rock, paper or scissors");
}

// declaring scores
var humanScore = 0;
var computerScore = 0;
