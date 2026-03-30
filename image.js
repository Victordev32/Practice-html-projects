let canvas=document.getElementById("canvas")
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
let context=canvas.getContext("2d");
canvas.style.backgroundColor="#de896d";

/*class Circle{
    constructor(x,y,r,c,t,s){
        this.x=x;
        this.y=y;
        this.r=r;
        this.c=c;
        this.s=s;
        
        this.dx=1*s;
        this.dy=1*s
        
    }
    draw(){
        context.beginPath();
        context.arc(this.x,this.y,this.r,0,Math.PI*2,false);
        context.stroke();
        context.closePath();
    }
    update(){
       this.x+=dx;
        this.y+=dy;
    }
}
let my_circle=new Circle(100,100,50,v,"black");
my_circle.draw(context);
function drawNew(){
    requestAnimationFrame(drawNew);
    my_circle.update();
}
drawNew();*/

class Image{
    constructor(ip,x,y)
}


