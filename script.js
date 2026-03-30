let time=document.getElementById("time")
let distance=document.getElementById("distance")
let res=document.querySelector(".result")
 let speed;
function calcSpeed(){
    speed=Number(distance.value)/Number(time.value)
res.innerHTML="<h3 style='padding: 20px'>Speed="+speed+"km/h</h3><button onclick='tomps()'>Convert to m/s</button>";
}
function tomps(){
    let newSpeed=speed*18/5
    res.innerHTML="<h3 style='padding: 20px'>Speed="+newSpeed+"m/s</h3><button onclick='calcSpeed()'>Convert to km/h</button>";
}