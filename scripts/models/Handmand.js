class Handman {

    constructor() {
        this.human = null;
    }

    drawNextPart(lives) {

        switch (lives) {
            case 7:
                this.human.drawHead();
                break;
            case 6:
                this.human.drawNeck();
                break;
            case 5:
                this.human.drawBody();
                break;
            case 4:
                this.human.drawArms();
                break;
            case 3:
                this.human.drawLegs();
                break;
            case 2:
                this.human.drawHands();
                break;
            case 1:
                this.human.drawShoes();
                break;
        }
    }

    drawAll(){
        this.drawScene();
        this.human.draw();
    }


    drawScene() {


        let x = canvas.width;

        let gallows = new Gallows(x, 0, "#5E471E", 5);
        gallows.draw();


        let ropePosX = gallows.horizontalPostPosX - gallows.radiusRing / 2;
        let ropePosY = gallows.ringPosY;
        let ropeHeight = canvas.height / 4;

        let rope = new Rope("#946E3C", 10, ropePosX, ropePosY, ropeHeight, false);
        let ropeDashed = new Rope("#DEA55B", 10, ropePosX, ropePosY, ropeHeight, true);
        this.human = new Human("#D9C6A0", ropePosX, ropeHeight);

        rope.draw();
        ropeDashed.draw();
    }

}