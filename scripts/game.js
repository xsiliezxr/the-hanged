// Declaración de variables y constantes para los botones
const letters1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const letters2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"];
const letters3 = ["Z", "X", "C", "V", "B", "N", "M"];
const buttonsContainer = document.getElementById("buttons");

const wordsEasy = ["HOLA", "ADIOS", "PERRO", "GATO", "ROSA", "CONEJO", "RATON", "ROJO", "DEDO", "LEON", "TIGRE", "ZEBRA", "SAL", "LAGARTO", "PESCADO", "PUERTA", "MESA", "SILLA", "SOL", "LAPIZ"];

const wordsMedium = ["PROGRAMACION", "JAVASCRIPT", "DESARROLLO", "COMPUTADORA", "TECLADO", "MONITOR", "INTERNET", "SOFTWARE", "HARDWARE", "ALGORITMO", "BASQUETBOL", "AMBULANCIA", "UNIVERSIDAD", "TELEVISOR", "TELEFONO", "RELOJ", "ESCUELA", "EDUCACION", "CIENCIA", "MATEMATICAS", "CABALLO", "SERPIENTE", "ELEFANTE", "JIRAFA", "TERREMOTO"];

const wordsHard = ["ASINCRONICO", "POLIMORFISMO", "HERENCIA", "ENCAPSULAMIENTO", "ABSTRACCION", "COMPOSICION", "AGREGACION", "INTERFAZ", "IMPLEMENTACION", "OPTIMIZACION", "TELECOMUNICACIONES", "NEUROCIENCIA", "ORNITOLOGIA", "PARALITICO", "HIPOTENUSA", "HIPERBOLOIDE", "CONSTITUCIONAL", "INDIVIDUALIDAD", "EXTRATERRESTRE", "MECANOGRAFIA"];


// Declaración de variables y constantes para el uso del canvas
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const handman = new Handman();

const user = User.load();
let word;

let lives = 7;
let isGameOver = false;
let remaingLetters;
let totalFound = 0;
let timeLeft;
let timerInterval;

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        let min = Math.floor(timeLeft / 60);
        let sec = timeLeft % 60;
        remaingTime.innerText = `${min}:${sec.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            gameOver(false);
            user.defeats += 1;
            user.save();
            setStats();
            isGameOver = true;
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) clearInterval(timerInterval);
}

window.addEventListener("resize", resizeCanvas);

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    handman.drawScene();
}


function setupButtonsContainer() {
    let container = document.createElement("div");
    container.className = "buttons__row";
    buttonsContainer.appendChild(container);
    return container;
}

function setupButtons(letters) {
    let rowButton = setupButtonsContainer();

    letters.forEach((letter) => {
        let button = document.createElement("button");
        button.innerText = letter;
        button.className = "buttons__btn";
        button.id = "btn" + letter;
        button.onclick = () => clickButton(button, letter);

        rowButton.appendChild(button);
    });
}

function addUsedLetter(letter, correct) {

    let usedLetter = document.createElement("span");
    usedLetter.innerText = letter;

    usedLetter.className = (correct) ? "menu__letter--correct" : "menu__letter--wrong";

    usedLetters.appendChild(usedLetter);
}

// Método para intentar adivinar la palabra completa
function tryWord() {
    let tryW = inputWord.value.toUpperCase().trim();
    if (tryW === "") return;
    if (tryW === word) {
        showWord();
        gameOver(true);
        user.wins += 1;
        user.save();
        setStats();
        isGameOver = true;
    } else {
        gameOver();
        user.defeats += 1;
        user.save();
        setStats();
        isGameOver = true;
    }
}

// Método para perder 1 vida
function loseLife() {
    let hearts = document.querySelectorAll(".menu__heart");
    let heart = hearts[hearts.length - 1];
    heart.classList.add("menu__heart--lost");
    heart.classList.remove("menu__heart");
    handman.drawNextPart(lives);
    lives--;

    if (lives === 0) {
        gameOver();
        user.defeats += 1;
        user.save();
        setStats();
    }

}

// Lógica al clickear un botón
function clickButton(button, letter) {
    totalFound = 0;
    let correct = revealLetter(letter);

    if (correct) {
        button.classList.add("buttons__btn--correct");
        remaingLetters -= totalFound;

        if (remaingLetters === 0) {
            gameOver(true);
            user.wins += 1;
            user.save();
            setStats();
            isGameOver = true;
        }
    } else {
        button.classList.add("buttons__btn--clicked");
        loseLife();
    };
    addUsedLetter(letter, correct);
    button.disabled = true;
}

// Función para terminar el juego
function gameOver(win = false) {
    stopTimer();
    let gameOver = document.getElementById("gameOver");
    gameOver.style.display = 'flex';
    wordReveal.innerText = word;

    if (win) {
        gameOverTitle.innerText = "¡Has ganado!";
        gameOverImg.src = "../img/champions.png";
        gameOverImg.alt = "Win";
    } else {
        gameOverTitle.innerText = "¡Has perdido!";
        gameOverImg.src = "../img/dead.png";
        gameOverImg.alt = "Dead";
    }
    isGameOver = true;
}


// Funcion para colocar stats
function setStats() {
    wins.innerText = user.wins;
    defeats.innerText = user.defeats;
    winrate.innerText = user.winrate;
}


// Método para crear los botones del teclado virtual
function createButtons() {
    // Generar botones primera fila
    setupButtons(letters1);
    setupButtons(letters2);
    setupButtons(letters3);
}

// Evento al presionar alguna tecla
window.addEventListener("keydown", (event) => {

    if (isGameOver) return;
    if (document.activeElement === inputWord) return;

    // Obtener la tecla
    let pressButton = event.key.toUpperCase();
    // Si existe dentro del teclado virtual
    if (
        letters1.includes(pressButton) ||
        letters2.includes(pressButton) ||
        letters3.includes(pressButton)) {
        // Cargar evento del botón específico
        event.preventDefault();
        let button = document.getElementById("btn" + pressButton);
        button.classList.add("buttons__btn--clicked");
        button.click();
    }

});

// Función para generar una palabra aleatoria
function randomWord() {
    switch (user.level) {
        case 1:
            return wordsEasy[Math.floor(Math.random() * wordsEasy.length)];
            break;
        case 2:
            return wordsMedium[Math.floor(Math.random() * wordsMedium.length)];
        case 3:
            return wordsHard[Math.floor(Math.random() * wordsHard.length)];
    }
}

// Funcion para generar los "_"
function setupSilhouette() {

    for (let i = 0; i < word.length; i++) {

        let div = document.createElement("div");
        div.className = "words__word";

        wordContainer.appendChild(div);
    }
}

// Función para revelar una letra específica y las veces que se repita en la palabra en la palabra
function revealLetter(letter) {

    let found = false;

    word.split("").forEach((char, index) => {
        if (char === letter) {

            let wordSpan = document.createElement("span");

            wordSpan.innerText = letter;

            let div = document.querySelectorAll(".words__word")[index];

            div.appendChild(wordSpan);
            found = true;
            totalFound += 1;
        }
    });
    return found;
}

// Función para mostrar la palabra completa
function showWord() {

    let letterContainer = document.querySelectorAll(".words__word");

    let indexLetter = 0;

    letterContainer.forEach((div) => {
        let wordSpan = document.createElement("span");

        wordSpan.innerText = word.charAt(indexLetter);

        div.appendChild(wordSpan);

        indexLetter++;
    });
}

// Funcion para redirigir
function redirect(URL) {
    stopTimer();
    let myFrame = parent.document.getElementById("myFrame");
    myFrame.src = URL;
}
// Al cargar la ventana
window.onload = function () {
    word = randomWord();
    remaingLetters = word.length;
    createButtons();
    resizeCanvas();
    setupSilhouette();
    setStats();
    nickname.innerText = user.nickname;

    if (user.level === 3) {
        levelSpan.innerText = "Difícil";
        timeLeft = 120;
        document.getElementById("remaingTime").innerText = "2:00";
        startTimer();
    }

    if (user.level === 2) {
        levelSpan.innerText = "Medio";
        timeLeft = 180;
        document.getElementById("remaingTime").innerText = "3:00";
        startTimer();
    }

    if (user.level === 1) {
        levelSpan.innerText = "Fácil";
        timeContainer.style.display = "none";
    }
};