// CONFIGURAÇÃO DE PARTÍCULAS
particlesJS('particles-js', {
    particles: {
        number: { value: 70, density: { enable: true, value_area: 800 } },
        color: { value: "#ffffff" },
        shape: { type: "circle" },
        opacity: { value: 0.9, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1 } },
        size: { value: 3, random: true, anim: { enable: true, speed: 1, size_min: 0.1 } },
        line_linked: { enable: false },
        move: { enable: true, speed: 1.5, direction: "none", random: true, straight: false, out_mode: "out" }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" },
            resize: true
        }
    },
    retina_detect: true
});

// VARIÁVEIS DO JOGO
const colors = ['c1', 'c2', 'c3', 'c4'];
let gameSequence = [];
let playerSequence = [];
let level = 1;
let score = 0;
let gameActive = false;

const startBtn = document.getElementById('start-btn');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const colorElements = colors.map(id => document.getElementById(id));

// Sons (Web Audio API)
const audioContext = new(window.AudioContext || window.webkitAudioContext)();

function playTone(frequency, duration) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
}

function getColorFrequency(id) {
    const frequencies = { 'c1': 1046.50, 'c2': 659.25, 'c3': 783.99, 'c4': 523.25 };
    return frequencies[id] || 440;
}

function activateColor(id) {
    const element = document.getElementById(id);
    element.classList.add('active');
    playTone(getColorFrequency(id), 500);

    setTimeout(() => {
        element.classList.remove('active');
    }, 500);
}

function nextLevel() {
    level++;
    score++;
    scoreElement.textContent = score < 10 ? '0' + score : score;
    levelElement.textContent = level;
    playerSequence = [];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    gameSequence.push(randomColor);
    showSequence();
}

function showSequence() {
    let i = 0;
    const interval = setInterval(() => {
        activateColor(gameSequence[i]);
        i++;
        if (i >= gameSequence.length) clearInterval(interval);
    }, 650);
}

function handleColorClick(id) {
    if (!gameActive) return;

    activateColor(id);
    playerSequence.push(id);

    const currentIndex = playerSequence.length - 1;
    if (playerSequence[currentIndex] !== gameSequence[currentIndex]) {
        gameOver();
        return;
    }

    if (playerSequence.length === gameSequence.length) {
        setTimeout(nextLevel, 1500);
    }
}

function gameOver() {
    gameActive = false;
    startBtn.textContent = "RECOMEÇAR";
    startBtn.style.backgroundColor = '#d50000';
    startBtn.style.color = '#fff';
    startBtn.style.border = 'none';

    document.body.style.animation = "shake 0.5s";
    setTimeout(() => document.body.style.animation = "", 500);
}

function startGame() {
    gameSequence = [];
    playerSequence = [];
    level = 1;
    score = 0;
    gameActive = true;

    scoreElement.textContent = '00';
    levelElement.textContent = level;

    startBtn.textContent = "REINICIAR";
    startBtn.style.backgroundColor = 'transparent';
    startBtn.style.color = '#3f51b5';
    startBtn.style.border = '0.5vh solid #3f51b5';

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    gameSequence.push(randomColor);

    setTimeout(showSequence, 1000);
}

// Listeners
startBtn.addEventListener('click', () => {
    if (!gameActive || ["RECOMEÇAR", "INICIAR"].includes(startBtn.textContent.toUpperCase())) {
        startGame();
    }
});

colorElements.forEach(element => {
    element.addEventListener('click', () => handleColorClick(element.id));
});