// Declaración de variables
let lang = "es";
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;
canvas.offsetLeft;
window.addEventListener('resize', resizeCanvas);

const music = (window.parent.document.getElementById('bg-music'));
music.volume = 0.1;

const user = new User();
let handman = new Handman();
const myFrame = window.parent.document.getElementById('myFrame');

// FUNCIONES

function redirect(event) {
    event.preventDefault();
    // Extraer el valor del input
    user.nickname = nickname.value;
    user.save();
    myFrame.src = "../subpages/select-level.html";
}

function toggleSound() {
    if (music.paused) {
        btnSoundBackground.className = "fi fi-sr-volume";
        music.play();
    } else {
        music.pause();
        btnSoundBackground.className = "fi fi-sr-volume-mute";
    }
}

function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    handman.drawAll();
}

window.onload = function () {
    resizeCanvas();

    if (music.paused) {
        btnSoundBackground.className = "fi fi-sr-volume-mute";
    } else {
        btnSoundBackground.className = "fi fi-sr-volume";
    }

};