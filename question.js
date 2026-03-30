let questions=[{
question:"Who is the president of kenya?",
choice:[{
   text:"Raila Odinga",correct:false},
    {text:"William Ruto",correct:true},
    {text:"Rigathi Gachagua",correct:false},
    {text:"Kalonzo Musyoka",correct:false}]
   },
    {
        question:"Which continent is kenya found?",
     choice:[{
   text:"Asia",correct:false},
    {text:"Europe",correct:false},
    {text:"Africa",correct:true},
    {text:"Australia",correct:false}]
}
];
let choiceBtn=document.querySelectorAll(".btn")
let quizCont=document.getElementById("quiz");
let choiceCont=document.getElementById("choice");
let startBtn=document.getElementById("start");
let Qindex;

window.addEventListener('load',start)
function start(){
   quizCont.innerHTML="<h3>Welcome</h3>";
    choiceCont.style.display="none";
    
    startBtn.addEventListener('click',startQuiz)
    
}
function startQuiz(){
    choiceCont.style.display="flex"
    startBtn.innerHTML="Next"
    Qindex=0;
    quizCont.innerHTML=questions[Qindex].question;
    questions.choice.forEach(()=>{
        //const button=document.createElement("button");
       // button.innerHTML="k";
       // alert(button)
        //button.classList.add("btn");
      //  choiceCont.appendChild(button);
        for(i=0;i<choiceBtn.length;i++){
        choiceBtn[i].innerHTML="k"
        }
    })
    
}
startBtn.addEventListener('click',nextQuiz)

function nextQuiz(){
    Qindex++;
}
