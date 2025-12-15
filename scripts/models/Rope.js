class Rope{
    constructor(color,widthLine,posX,posY,height=150,dashed=false){
        this.color = color;
        this.widthLine = widthLine;
        this.posX = posX;
        this.posY = posY;
        this.height = height;

        this.dashed = dashed;
    }   

    draw(){
        this.drawLine();
        this.drawArcs();
    }

    drawLine(){

        ctx.beginPath();
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.widthLine;

        if(this.dashed){
            ctx.setLineDash([10,10]);
        }

        ctx.moveTo(this.posX, this.posY);
        ctx.lineTo(this.posX, this.height);
        ctx.stroke();
        ctx.closePath();
    }

    drawArcs(){

    }
}