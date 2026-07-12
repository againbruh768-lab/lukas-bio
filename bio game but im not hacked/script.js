let playerX = 150;
let playerY = 150;
let speed = 3;
let playerWidth = 50;
let playerHeight = 50;
let walls = [
    {
        x: 300,
        y: 100,
        width: 20,
        height: 300
    },

    {
        x: 10,
        y: 100,
        width: 300,
        height: 20
    },

    {
        x: 10,
        y: 400,
        width: 300,
        height: 20
    },
   
    {
      x: 10,
      y: 100,
        width: 20,
        height: 300  
    }
];


let player = document.getElementById("player");
let keys = {};

document.addEventListener("keydown", function(event) {
    keys[event.key] = true;
    console.log(event.key + " pressed");
});

document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});

function gameLoop() {

let newX = playerX;
let newY = playerY;

    if (keys["d"]) {
        newX += speed;
    }

    if (keys["a"]) {
        newX -= speed;
    }

    if (keys["w"]) {
        newY -= speed;
    }

    if (keys["s"]) {
        newY += speed;
    }

    console.log("checking");


    if (!isColliding(newX, playerY))  {
    playerX = newX;
}
    if (!isColliding(playerX, newY))   {
    playerY = newY;}

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    requestAnimationFrame(gameLoop);
}
gameLoop();

function isColliding(testX, testY) {

    let playerLeft = testX;
    let playerRight = testX + playerWidth;
    let playerTop = testY;
    let playerBottom = testY + playerHeight;

    for (let wall of walls) {

        let wallLeft = wall.x;
        let wallRight = wall.x + wall.width;
        let wallTop = wall.y;
        let wallBottom = wall.y + wall.height;


        if (playerRight < wallLeft) {
            continue;
        }

        if (playerLeft > wallRight) {
            continue;
        }

        if (playerBottom < wallTop) {
            continue;
        }

        if (playerTop > wallBottom) {
            continue;
        }

        return true;
    }

    return false;
}