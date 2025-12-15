class Gallows{
    constructor(GallowsPosX, GallowsPosY,color,widthLine){
        this.GallowsPosX = GallowsPosX;
        this.GallowsPosY = GallowsPosY;
        this.color = color;
        // Calcular ancho de las lineas responsive
        this.widthLine = canvas.width*(widthLine/100);

        // POSTE HORIZONTAL
        // Y = GallowsPosY
        this.horizontalPostPosX = 0;
        this.widthHorizontalPost = 0;
        //this.heightHorizontalPost = 0;
        
        // POSTE VERTICAL
        this.verticalPostPosX = 0;
        this.verticalPostPosY = 0;
        this.widthVerticalPost = 0;
        this.heightVerticalPost = 0;

        // BASE
        this.basePosX = 0;
        this.basePosY = 0;
        this.widthBase = 0;
        this.heightBase = 0;

        // Anillo
        this.ringPosX = 0;
        this.ringPosY = 0;
        this.radiusRing = 0;

    }

    draw(){
        // Llamar métodos para dibujar cada parte de la horca
        this.drawHorizontalPost();
        this.drawVerticalPost();
        this.drawInclinedPost();
        this.drawBase();
        this.drawRing();
    }

    drawHorizontalPost(){
        // Calcular el ancho del poste horizontal
        this.widthHorizontalPost = canvas.width/2;
        this.heightHorizontalPost = this.widthLine;
        // Calcular la posición en x restando el ancho para tener una posición exacta
        this.horizontalPostPosX = this.GallowsPosX - this.widthHorizontalPost;

        ctx.clearRect(this.horizontalPostPosX,this.GallowsPosY,this.widthHorizontalPost,this.heightHorizontalPost);

        // Dibujar
        ctx.beginPath();
        ctx.rect(this.horizontalPostPosX,this.GallowsPosY,this.widthHorizontalPost,this.heightHorizontalPost);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    drawVerticalPost(){
        this.widthVerticalPost = this.widthLine;
        this.heightVerticalPost = canvas.height - this.heightHorizontalPost;
        this.verticalPostPosX = this.horizontalPostPosX+this.widthHorizontalPost-this.widthVerticalPost;
        this.verticalPostPosY = this.heightHorizontalPost;

        ctx.clearRect(this.verticalPostPosX,this.verticalPostPosY,this.widthVerticalPost,this.heightVerticalPost);

        ctx.beginPath();
        ctx.rect(this.verticalPostPosX,this.verticalPostPosY,this.widthVerticalPost,this.heightVerticalPost);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    drawInclinedPost(){


        let startX = this.verticalPostPosX+this.widthVerticalPost/2;
        let startY = this.heightVerticalPost/4;
        let finishX = this.horizontalPostPosX+this.horizontalPostPosX/2;
        let finishY = this.GallowsPosY;

        ctx.beginPath();
        ctx.moveTo(startX,startY);
        ctx.lineTo(finishX,finishY);
        ctx.lineWidth = this.widthLine;
        ctx.strokeStyle = this.color;
        ctx.stroke();
        ctx.closePath();
    
    }

    drawBase(){

        this.widthBase = canvas.width;
        this.heightBase = this.widthLine*2;
        this.basePosX = this.verticalPostPosX-this.widthBase;
        // PENDIENTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
        this.basePosY = this.heightVerticalPost-this.heightBase/2;

        ctx.clearRect(this.basePosX,this.basePosY,this.widthBase,this.heightBase);

        ctx.beginPath();
        ctx.rect(this.basePosX,this.basePosY,this.widthBase,this.heightBase);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }

    drawRing(){

        this.radiusRing = 30;
        this.ringPosX = this.horizontalPostPosX - this.radiusRing/2;
        this.ringPosY = this.heightHorizontalPost/2;

        ctx.beginPath();
        ctx.arc(this.ringPosX,this.ringPosY,this.radiusRing/2,0,Math.PI*2);
        ctx.strokeStyle = "#D6C454";
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.closePath();
    }
} 