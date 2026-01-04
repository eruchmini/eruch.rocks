// ABOUTME: This file implements the core game logic for Rock Paper Scissors
// ABOUTME: Handles player choices, computer AI, score tracking, and result display

type Choice = "rock" | "paper" | "scissors";

interface GameState {
  playerScore: number;
  computerScore: number;
  tieScore: number;
}

const gameState: GameState = {
  playerScore: 0,
  computerScore: 0,
  tieScore: 0,
};

const choices: Choice[] = ["rock", "paper", "scissors"];

const choiceEmojis: Record<Choice, string> = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️",
};

function getComputerChoice(): Choice {
  const randomIndex = Math.floor(Math.random() * choices.length);
  const choice = choices[randomIndex];
  if (!choice) {
    throw new Error("Invalid choice index");
  }
  return choice;
}

function determineWinner(playerChoice: Choice, computerChoice: Choice): "win" | "lose" | "tie" {
  if (playerChoice === computerChoice) {
    return "tie";
  }

  const winConditions: Record<Choice, Choice> = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
  };

  return winConditions[playerChoice] === computerChoice ? "win" : "lose";
}

function updateScoreDisplay(): void {
  const playerScoreEl = document.getElementById("player-score");
  const computerScoreEl = document.getElementById("computer-score");
  const tieScoreEl = document.getElementById("tie-score");

  if (playerScoreEl) playerScoreEl.textContent = gameState.playerScore.toString();
  if (computerScoreEl) computerScoreEl.textContent = gameState.computerScore.toString();
  if (tieScoreEl) tieScoreEl.textContent = gameState.tieScore.toString();
}

function displayResult(playerChoice: Choice, computerChoice: Choice, result: "win" | "lose" | "tie"): void {
  const resultDisplay = document.getElementById("result-display");
  if (!resultDisplay) return;

  const resultMessages: Record<"win" | "lose" | "tie", string> = {
    win: "You Win!",
    lose: "You Lose!",
    tie: "It's a Tie!",
  };

  const resultClasses: Record<"win" | "lose" | "tie", string> = {
    win: "win",
    lose: "lose",
    tie: "tie",
  };

  resultDisplay.innerHTML = `
    <div class="result-text ${resultClasses[result]}">${resultMessages[result]}</div>
    <div class="result-choices">
      <div class="result-choice">
        <div class="result-choice-icon">${choiceEmojis[playerChoice]}</div>
        <div class="result-choice-label">You</div>
      </div>
      <div class="vs">VS</div>
      <div class="result-choice">
        <div class="result-choice-icon">${choiceEmojis[computerChoice]}</div>
        <div class="result-choice-label">Computer</div>
      </div>
    </div>
  `;
}

function playRound(playerChoice: Choice): void {
  const computerChoice = getComputerChoice();
  const result = determineWinner(playerChoice, computerChoice);

  if (result === "win") {
    gameState.playerScore++;
  } else if (result === "lose") {
    gameState.computerScore++;
  } else {
    gameState.tieScore++;
  }

  updateScoreDisplay();
  displayResult(playerChoice, computerChoice, result);
}

function resetGame(): void {
  gameState.playerScore = 0;
  gameState.computerScore = 0;
  gameState.tieScore = 0;

  updateScoreDisplay();

  const resultDisplay = document.getElementById("result-display");
  if (resultDisplay) {
    resultDisplay.innerHTML = "";
  }
}

function initializeGame(): void {
  const choiceButtons = document.querySelectorAll<HTMLButtonElement>(".choice-btn");
  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.getAttribute("data-choice") as Choice;
      if (choice) {
        playRound(choice);
      }
    });
  });

  const resetButton = document.getElementById("reset-btn");
  if (resetButton) {
    resetButton.addEventListener("click", resetGame);
  }
}

// Initialize the game when the DOM is ready
document.addEventListener("DOMContentLoaded", initializeGame);
