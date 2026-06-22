const btnChoice = document.querySelectorAll(".choice-btn")
const btnPlayAgain = document.querySelector(".play-again-btn")
const playerScoreDisplay = document.querySelector("#player-score")
const computerScoreDisplay = document.querySelector("#computer-score")
const imgUserChoice = document.querySelector("#usr-choice")
const imgCompChoice = document.querySelector("#comp-choice")
const resultDisplay = document.querySelector("#result")

let result = ""
let playerScore = 0
let computerScore = 0
const userChoices = {
  rock: "rock-usr.png",
  paper: "paper-usr.png",
  scissors: "scissors-usr.png",
}
const computerChoices = {
  rock: "rock-comp.png",
  paper: "paper-comp.png",
  scissors: "scissors-comp.png",
}

btnChoice.forEach((btn) => {
  btn.addEventListener("click", choiceHandler)
})

function choiceHandler(event) {
  result = ""
  let userChoice = event.currentTarget.id
  let cpuChoice
  switch (Math.floor(Math.random() * 3) + 1) {
    case 1:
      cpuChoice = "rock"
      break
    case 2:
      cpuChoice = "paper"
      break
    case 3:
      cpuChoice = "scissors"
  }

  imgCompChoice.src = `./img/${computerChoices[cpuChoice]}`
  imgUserChoice.src = `./img/${userChoices[userChoice]}`

  //Decision making
  if (userChoice === "rock" && cpuChoice === "rock") {
    result = `It's a tie`
  }
  if (userChoice === "rock" && cpuChoice === "paper") {
    result = "Computer wins!"
    computerScore++
  }
  if (userChoice === "rock" && cpuChoice === "scissors") {
    result = `You win!`
    playerScore++
  }
  if (userChoice === "paper" && cpuChoice === "rock") {
    result = `You win!`
    playerScore++
  }
  if (userChoice === "paper" && cpuChoice === "paper") {
    result = `It's a tie!`
  }
  if (userChoice === "paper" && cpuChoice === "scissors") {
    result = `Computer wins!`
    computerScore++
  }
  if (userChoice === "scissors" && cpuChoice === "rock") {
    result = `Computer wins!`
    computerScore++
  }
  if (userChoice === "scissors" && cpuChoice === "paper") {
    result = `You win!`
    playerScore++
  }
  if (userChoice === "scissors" && cpuChoice === "scissors") {
    result = `It's a tie!`
  }

  playerScoreDisplay.textContent = playerScore
  computerScoreDisplay.textContent = computerScore
  resultDisplay.textContent = result
}

btnPlayAgain.addEventListener("click", () => {
  computerScore = 0
  playerScore = 0
  playerScoreDisplay.textContent = 0
  computerScoreDisplay.textContent = 0

  imgCompChoice.src = `./img/rock-comp.png`
  imgUserChoice.src = `./img/rock-usr.png`
  result = ""
  resultDisplay.textContent = `Make your move!`
})
