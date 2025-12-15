class Human {
    constructor(color, posX, posY) {
        this.color = color;
        this.posX = posX;
        this.posY = posY;

        // Cabeza
        this.radiusHead = 0;

        // Cuello
        this.widthNeck = 0;
        this.heightNeck = 0;
        this.neckPosX = 0;
        this.neckPosY = 0;

        // Cuerpo
        this.bodyPosX = 0;
        this.bodyPosY = 0;
        this.widthBody = 0;
        this.heightBody = 0;

        // Brazos
        this.armPosX = 0;
        this.armPosY = 0;
        this.widthArm = 0;
        this.heightArm = 0;

        // Piernas
        this.legPosX = 0;
        this.legPosY = 0;
        this.widthLeg = 0;
        this.heightLeg = 0;
    }

    draw() {
        this.drawHead();
        this.drawNeck();
        this.drawBody();
        this.drawArms();
        this.drawLegs();
        this.drawHands();
        this.drawShoes();
    }

    drawHead() {

        this.radiusHead = canvas.width * 0.05;

        ctx.beginPath();
        ctx.arc(this.posX, this.posY, this.radiusHead, 0, Math.PI * 2);
        ctx.fillStyle = this.color;

        ctx.strokeStyle = "#90846A";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();

        ctx.fill();
        ctx.closePath();
    }

    drawNeck() {

        this.widthNeck = this.radiusHead / 2;
        this.heightNeck = canvas.height * 0.05;

        this.neckPosY = this.posY + this.radiusHead;
        this.neckPosX = this.posX - (this.widthNeck / 2);

        ctx.beginPath();
        ctx.rect(this.neckPosX, this.neckPosY, this.widthNeck, this.heightNeck);
        ctx.fillStyle = this.color;
        ctx.fill();

        ctx.strokeStyle = "#90846A";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();
        ctx.closePath();
    }

    drawBody() {

        this.widthBody = this.radiusHead * 2;
        this.heightBody = canvas.height * 0.20;
        this.bodyPosX = this.posX - (this.widthBody / 2);
        this.bodyPosY = this.neckPosY + this.heightNeck;


        ctx.beginPath();
        ctx.roundRect(this.bodyPosX, this.bodyPosY, this.widthBody, this.heightBody, 0);
        ctx.fillStyle = "#17C0C0";
        ctx.fill();

        ctx.strokeStyle = "#0F8080";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();
        ctx.closePath();

        ctx.beginPath();
        ctx.arc(this.posX, this.bodyPosY - 2, this.heightNeck / 2, 0, Math.PI);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = "#90846A";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();
        ctx.closePath();
    }

    drawArms() {
        this.drawArm(true);
        this.drawArm(false);
    }

    drawLegs() {
        this.drawLeg(true);
        this.drawLeg(false);
    }

    drawArm(isLeft) {

        this.widthArm = this.radiusHead;
        this.heightArm = canvas.height * 0.15;
        this.armPosX = isLeft ? this.bodyPosX - this.widthArm + (this, this.widthArm / 4) : this.bodyPosX + this.widthBody - (this.widthArm / 4);
        this.armPosY = this.bodyPosY;

        ctx.beginPath();
        ctx.roundRect(this.armPosX, this.armPosY, this.widthArm, this.heightArm, (isLeft ? [25, 0, 0, 0] : [0, 25, 0, 0]));
        ctx.fillStyle = "#17C0C0";
        ctx.fill();
        ctx.strokeStyle = "#0F8080";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();
        ctx.closePath();

    }

    playAnimationArm() {

    }

    drawLeg(isLeft) {

        ctx.beginPath();
        this.widthLeg = this.widthBody / 2;
        this.heightLeg = this.heightBody;
        this.legPosX = isLeft ? this.bodyPosX : this.bodyPosX + this.widthLeg;
        this.legPosY = this.bodyPosY + this.heightBody;

        ctx.roundRect(this.legPosX, this.legPosY, this.widthLeg, this.heightLeg, (isLeft ? [0, 0, 0, 25] : [0, 0, 25, 0]));

        ctx.fillStyle = "#5555A0";
        ctx.fill();
        ctx.strokeStyle = "#000071";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();
        ctx.closePath();

    }

    drawHands() {
        this.drawHand(true);
        this.drawHand(false);
    }
    drawHand(isLeft = true) {

        let handRadius = this.widthArm / 2;
        let handPosX = isLeft ? (this.bodyPosX - this.widthArm + (this, this.widthArm / 4)) + handRadius : (this.bodyPosX + this.widthBody - (this.widthArm / 4)) + handRadius;
        let handPosY = this.armPosY + this.heightArm;

        ctx.beginPath();

        ctx.arc(handPosX, handPosY, handRadius, 0, Math.PI);

        ctx.fillStyle = this.color;
        ctx.fill();

        ctx.strokeStyle = "#90846A";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();
        ctx.closePath();
    }

    drawShoes() {
        this.drawShoe(true);
        this.drawShoe(false);
    }

    drawShoe(isLeft = true) {

        let shoeWidth = this.widthLeg * 0.8;
        let shoeHeight = this.heightLeg / 6;
        let shoePosX = isLeft ? (this.bodyPosX + this.widthLeg / 4) : this.bodyPosX + this.widthLeg;
        let shoePosY = this.legPosY + this.heightLeg - shoeHeight / 2;

        ctx.beginPath();
        ctx.roundRect(shoePosX, shoePosY, shoeWidth, shoeHeight, [10, 10, 10, 10]);
        ctx.fillStyle = "#6B6B6B";
        ctx.fill();
        ctx.strokeStyle = "#474747";
        ctx.lineWidth = 2;
        ctx.setLineDash([0]);
        ctx.stroke();
        ctx.closePath();
    }
}