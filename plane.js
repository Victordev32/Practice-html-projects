const inc=document.getElementById("in");
let odds=Math.floor(Math.random()*1000);
const time=Math.floor(Math.random()*1000)*15;
function start(){
    //const time=Math.floor(Math.random()*1000)*15;
    //setTimeout('count()',time)
    
//}
//function count(){
    //
    setInterval('add()',odds)
}
function add(){
    let x=6;
    let i=Math.random();
    //for(x=0;x<=100;x++){
    
    inc.innerHTML=i;
   // }
    
}
