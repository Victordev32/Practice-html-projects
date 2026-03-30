const canvas=document.getElementById("canvas")
const context=canvas.getContext("2d")
let c_width=window.innerWidth;
let c_height=window.innerHeight;
 canvas.height=c_height
canvas.width=c_width;
let v;
class Circle{
    constructor(x,y,r,c,t,s){
        this.y=y;
        this.x=x;
        this.r=r;
        this.c=c;
        this.t=t;
        this.s=s;
        
        this.dx=1*this.s;
        this.dy=this.s*1;
    }
    draw(){
        context.beginPath();
        context.fillText(this.t,this.x,this.y)
        context.textAlign="center";
        context.textBaseline="middle";
        context.font="200 Arial";
        context.arc(this.x,this.y,this.r,0,Math.PI*2,false);
        context.stroke();
        context.closePath();
    }
    update(){
        //context.clearRect(0,0,c_width,c_height)
        v=0;
        this.draw(context);
        this.x+=this.dx;
        this.y+=this.dy;
        if((this.x+this.r)>c_width){
            this.dx=-this.dx;
            v++
        }
        if((this.y+this.r)>c_height){
            this.dy=-this.dy;
            v++
        }
        if((this.y+this.r)<0){
            this.dy=-this.dy;
            v++;
        }
        if((this.x+this.r)<0){
            this.dx=-this.dx;
        }
    }
}
let circles=[];
let distance=function(x1,y1,x2,y2){
    let res=Math.sqrt(Math.pow(x2-x1,2)+Math.pow(y2-y1,2));
    return res;
}

let round;


for(i=0;i<10;i++){
  let ry=Math.random()*c_height;
let rx=Math.random()*c_width;
 round=new Circle(rx,ry,50,"red","A",v);
//let round2=new Circle(200,200,100,"red","B",0);
   circles.push(round)
drawCircle(circles[i])

}
function drawCircle(circle){
round.draw(context);
}
let updateCircle=function(){
    requestAnimationFrame(updateCircle);
    context.clearRect(0,0,c_width,c_height)
    round.update()
}
}
updateCircle();