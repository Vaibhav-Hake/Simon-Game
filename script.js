let gameSeq=[];
let userSeq=[];
let h2=document.querySelector("h2");
let btns=["yellow","red","green","purple"]

 let started=false;
 let level=0;

 document.addEventListener("keypress",function(){
   if(started==false){
    console.log("Game is Started");
    started=true;
    levelUp();
   }
 })
function flash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

 function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*3);
    let randomColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randomColor}`);
   // console.log(randIdx);
  ////  console.log(randomColor);
   // console.log(randBtn);
   gameSeq.push(randomColor);

      flash(randBtn);
 }

 function btnPress(){
  let btn=this;
  userFlash(btn);
  userColor=btn.getAttribute("id")
  userSeq.push(userColor);
 // console.log(userColor);
 check(userSeq.length-1);
 }

 let allBtns=document.querySelectorAll(".btn");
 for(btn of allBtns){
    btn.addEventListener("click",btnPress);
 }
 
 function check(idx){
  if(userSeq[idx]===gameSeq[idx]){
    if(userSeq.length==gameSeq.length){
        setTimeout(levelUp,1000);
    }
  } 
  else{
    h2.innerHTML=`Game Over!Your score Was <b>${level}</b> <br> Press any Key to Start`
   document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="White";
    },150);
    Reset();
 }

}
function Reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}