let randomNumber;
let attempts;
let previousGuesses = [];

function initGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  previousGuesses = [];

  document.getElementById("message").textContent = '';
  document.getElementById("attempts").textContent = '';
  document.getElementById("guessInput").value = '';
  document.getElementById("guessInput").disabled = false;
  document.querySelector("button[onclick='checkGuess()']").disabled = false;

  // Ativa o envio com Enter
  document.getElementById("guessInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      checkGuess();
    }
  });
}

function checkGuess() {
  const guess = parseInt(document.getElementById("guessInput").value);

  if (isNaN(guess) || guess < 1 || guess > 100) {
    document.getElementById("message").textContent = 'Por favor, insira um número entre 1 e 100.';
    return;
  }

  attempts++;
  previousGuesses.push(guess);

  if (guess === randomNumber) {
    document.getElementById("message").textContent = `Parabéns! Você acertou o número ${randomNumber}.`;
    document.getElementById("attempts").textContent = `Você acertou em ${attempts} tentativa(s)! Palpites: ${previousGuesses.join(', ')}`;
    document.getElementById("guessInput").disabled = true;
    document.querySelector("button[onclick='checkGuess()']").disabled = true;
  } else if (guess < randomNumber) {
    document.getElementById("message").textContent = 'Tente um número maior.';
  } else {
    document.getElementById("message").textContent = 'Tente um número menor.';
  }

  document.getElementById("guessInput").value = '';
}

function resetGame() {
  initGame();
}

// Iniciar o jogo ao carregar
window.onload = initGame;
