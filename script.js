let score = 0;
let timeLeft = 60;
let currentTarget = 0;
let gameInterval, numberInterval;

const startBtn = document.getElementById('start-btn');
const targetDisplay = document.getElementById('target-number');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const numpad = document.querySelector('.numpad');

// Génération des boutons 1 à 10
for (let i = 1; i <= 10; i++) {
    const btn = document.createElement('button');
    btn.innerText = i;
    btn.classList.add('num-btn');
    btn.onclick = () => checkNumber(i, btn);
    numpad.appendChild(btn);
}

startBtn.onclick = () => {
    document.getElementById('start-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    startGame();
};

function startGame() {
    // Changer le nombre toutes les 500ms
    numberInterval = setInterval(() => {
        currentTarget = Math.floor(Math.random() * 10) + 1;
        targetDisplay.innerText = currentTarget;
        // Animation de changement
        targetDisplay.style.transform = "scale(1.2)";
        setTimeout(() => targetDisplay.style.transform = "scale(1)", 100);
    }, 500);

    // Compte à rebours
    gameInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) endGame();
    }, 1000);
}

function checkNumber(num, btn) {
    if (num === currentTarget) {
        score++;
        scoreDisplay.innerText = score;
        btn.classList.add('correct');
        setTimeout(() => btn.classList.remove('correct'), 200);
    }
}

function endGame() {
    clearInterval(gameInterval);
    clearInterval(numberInterval);
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('end-screen').classList.add('active');
    document.getElementById('final-score').innerText = score;
}