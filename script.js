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

// declaring scores
var humanScore = 0;
var computerScore = 0;

const results = document.querySelector(".results")


// function to play a round
function playRound(humanChoice,computerChoice) {
    document.getElementById("computerChoice").textContent = (`Computer chose ${computerChoice}.`);
    if ((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "paper" && computerChoice == "rock")
        || (humanChoice == "scissors" && computerChoice == "paper")) {
            document.getElementById("roundResult").textContent = (`You win! ${humanChoice} beats ${computerChoice}!`);
            humanScore ++;
    } else if ((computerChoice == "rock" && humanChoice == "scissors") || (computerChoice == "paper" && humanChoice == "rock")
        || (computerChoice == "scissors" && humanChoice == "paper")) {
            document.getElementById("roundResult").textContent = (`You lose :( ${computerChoice} beats ${humanChoice}`);
            computerScore ++;
    } else if ((computerChoice == humanChoice)){
            document.getElementById("roundResult").textContent = ("It's a tie!!");
        }
    document.getElementById("scoreCount").textContent = (`Current score: Player: ${humanScore} Computer: ${computerScore}`);
    if ((humanScore == 5) || (computerScore == 5)) roundEnd();
}

function roundEnd() {
    if (humanScore == 5) {
        document.getElementById("gameResult").textContent = "You win the game!"
    }

    else if (computerScore == 5) {
        document.getElementById("gameResult").textContent = "You lose the game"
    }
    else {
        document.getElementById("gameResult").textContent = "ERROR"
    }
    humanScore = 0;
    computerScore = 0;
    document.getElementById("scoreCount").textContent = (`Current score: Player: ${humanScore} Computer: ${computerScore}`);
}


let rockbutton = document.querySelector('#rbutton');
rockbutton.addEventListener("click", () => {
    console.log("rclick");
    playRound("rock",getComputerChoice());
})

let paperbutton = document.querySelector('#pbutton');
paperbutton.addEventListener("click", () => {
    console.log("pclick");
    playRound("paper",getComputerChoice()); 
})

let scissorsbutton = document.querySelector('#sbutton');
scissorsbutton.addEventListener("click", () => {
    console.log("s click");
    playRound("scissors",getComputerChoice());
})


/*
// function to play the whole game
function playGame() {
    for (let x=0; x<5; x++) {
        var result = playRound(,getComputerChoice());
        switch (result) {
            case "win":
                humanScore++;
                break;
            case "lose":
                computerScore++;
                break;
        }
        document.getElementById("scoreCount").textContent = (`Current score: Player: ${humanScore} Computer: ${computerScore}`);
    }
    if (humanScore > computerScore){
        return (`Game over! You win :)`)
    } else if (computerScore > humanScore) {
        return (`Game over! You lose :(`)
    } else if (computerScore == humanScore) {
        return (`Game over! It's a tie`)
    }
}

document.getElementById("gameResult").textContent = (playGame());
*/