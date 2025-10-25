// Fonction pour obtenir le choix de l'ordinateur
function getComputerChoice() {
  const randomNum = Math.floor(Math.random() * 3);
  if (randomNum === 0) return "rock";
  else if (randomNum === 1) return "paper";
  else return "scissors";
}

// Fonction pour obtenir le choix de l'humain
function getHumanChoice() {
  const choice = prompt("Choisissez : rock, paper ou scissors ?");
  return choice.toLowerCase();
}

// Variables globales pour les scores
let humanScore = 0;
let computerScore = 0;

// Fonction pour jouer un seul tour
function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    console.log("Égalité !");
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log(`Vous gagnez ! ${humanChoice} bat ${computerChoice}.`);
    humanScore++;
  } else {
    console.log(`Vous perdez ! ${computerChoice} bat ${humanChoice}.`);
    computerScore++;
  }

  console.log(`Score : Humain ${humanScore} - Ordinateur ${computerScore}`);
}

// Fonction pour jouer l'intégralité du jeu (5 tours)
function playGame() {
  humanScore = 0;
  computerScore = 0;

  for (let i = 0; i < 5; i++) {
    console.log(`\n--- Tour ${i + 1} ---`);
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }

  console.log("\n=== Résultat final ===");
  if (humanScore > computerScore) {
    console.log("Vous avez gagné la partie !");
  } else if (humanScore < computerScore) {
    console.log("L'ordinateur a gagné !");
  } else {
    console.log("Match nul !");
  }
}

// Lancer le jeu
playGame();
