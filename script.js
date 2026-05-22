class Player {
    constructor() {
        this.width = 3
        this.height = 6
        this.positionX = 50 -(this.width / 2)
        this.positionY = 0

        this.updateUI()
    }
    updateUI() {
        const playerElm = document.getElementById("player")
        playerElm.style.left = this.positionX + "vw"
        playerElm.style.bottom = this.positionY + "vh"
        playerElm.style.width = this.width + "vw"
        playerElm.style.height = this.height + "vh"
    }
    moveLeft() {
        if (this.positionX > 0) {
            this.positionX--
            this.updateUI()
        }
    }
    moveRight() {
        if(this.positionX < 100 - this.width) {
            this.positionX++
            this.updateUI()
        }
    }
}


class Obstacle {
    constructor() {
        this.width = 3
        this.height = 6
        this.positionX = Math.floor(Math.random() * (100 - this.width + 1))
        this.positionY = Math.random() * 100
        this.obstacleElm = null

        this.speedX = (Math.random() * 2 + 1) * (Math.random() < 0.5 ? -1 : 1);
        this.speedY = (Math.random() * 2 + 1) * (Math.random() < 0.5 ? -1 : 1);
        

        this.createDomElement()
        this.updateUI()
    }
    createDomElement() {
        this.obstacleElm = document.createElement("div")

        this.obstacleElm.className = "obstacle"

        const parentElm = document.getElementById("board")
        parentElm.appendChild(this.obstacleElm)
    }
    updateUI() {
        this.obstacleElm.style.left = this.positionX + "vw"
        this.obstacleElm.style.bottom = this.positionY + "vh"
        this.obstacleElm.style.width = this.width + "vw"
        this.obstacleElm.style.height = this.height + "vh"
    }
    move() {
        this.positionX += this.speedX;
        this.positionY += this.speedY

        if(this.positionX <= 0 || this.positionX >= 100 - this.width) {
            this.speedX *= -1;
        }

        if(this.positionY <= 0 || this.positionY >= 100 - this.height) {
            this.speedY *= -1;
        }

        this.updateUI();
    }
}


const player = new Player()

let obstacleArr = [];
let score = 0;

setInterval(() => {
    const newObstacle = new Obstacle()
    obstacleArr.push(newObstacle)
}, 5000)

 const scoreInterval = setInterval(() => {
        score++;
        document.getElementById("score").innerText =
        `Score: ${score}`;
 },1000);


setInterval(() => {
    obstacleArr.forEach(function (obstacleInstance, i, arr) {
        obstacleInstance.move()

        if(
            player.positionX < obstacleInstance.positionX + obstacleInstance.width &&
            player.positionX + player.width > obstacleInstance.positionX &&
            player.positionY < obstacleInstance.positionY + obstacleInstance.height &&
            player.positionY + player.height > obstacleInstance.positionY
        ){
            console.log("game over!");
            location.href = "gameover.html"
        }
    })
}, 80)



document.addEventListener("keydown", (e) => {
    if(e.code === "ArrowLeft"){
        player.moveLeft()
    } else if (e.code === "ArrowRight") {
        player.moveRight()
    }
})