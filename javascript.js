//console.log("Hello, World!")

function getComputerChoice(){
    let choice = Math.random();
    if (choice < 0.33) {
        return 'rock';
    }
    else if (choice > 0.66) {
        return 'paper';
    }
    else return 'scissors';
}

function getHumanChoice() {
    let choice = window.prompt('Choose your fighter:','')
    return choice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    let statement = '';
    if (humanChoice.toLowerCase() == 'rock') {
        switch(computerChoice){
            case "paper":
                statement = "You lose! Paper beats Rock";
                break;
            case "rock":
                statement = "Draw! Rock vs Rock";
                break;
            case "scissors":
                statement = "You win! Rock beats Scissors";
            }
    }
    else if (humanChoice.toLowerCase() == 'paper') {
        switch(computerChoice){
            case "scissors":
                statement = "You lose! Scissors beat Paper";
                break;
            case "paper":
                statement = "Draw! Paper vs Paper";
                break;
            case "rock":
            statement = "You win! Rock beats Paper";
            }
    }
    else if (humanChoice.toLowerCase() =='scissors'){
            switch(computerChoice){
            case "rock":
                statement = "You lose! Rock beats Scissors";
                break;
            case "scissors":
                statement = "Draw! Scissors vs Scissors";
                break;
            case "paper":
            statement = "You win! Scissors beat Paper";
            }   
        }
    return console.log(statement);
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection)