const myFrame = window.parent.document.getElementById('myFrame');

function redirectToLevel(level) {
    let user = User.load();
    user.level = level;
    user.save();
    myFrame.src = "../subpages/game.html";
}