let gameSeq = [];
let userSeq = [];
let btns = ["blue", "green", "yellow", "pink"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if(event.key==="enter"){

    }
    if (started==false) {
        console.log("Game started");
        started = true;
        levelUp();
    }
   
});

function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 700);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 300);
}

function levelUp() {
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;  
    let rndmIdx = Math.floor(Math.random() * 4); 
    let randomclr = btns[rndmIdx];
    let random = document.querySelector(`.${randomclr}`);  
    gameSeq.push(randomclr);
    console.log(gameSeq);
    btnflash(random);
}
function checkAns(idx){
    if(gameSeq[idx]===userSeq[idx]){
       if(gameSeq.length==userSeq.length){
        setTimeout(levelUp,1000);
    }
    }else{
        h2.innerHTML = `Game Over!☹☹<br>Your Score is ${level}<br>Press any key to restart`; 
        document.querySelector(".box").style.backgroundColor="red" ;
        setTimeout(function(){
            document.querySelector(".box").style.backgroundColor="white";
        },250);
        reset();
    }
}

function btnPress() {
  
    let btn1 = this;
    userflash(btn1);
    

    userColor=btn1.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".blue,.green,.yellow,.pink");
allbtns.forEach(btn1 => {
    btn1.addEventListener("click", btnPress);
});
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level =0;
}

 
