
let h2=document.querySelector('h2')
let randcolor=["yellow","green","red","purple"];
let level=0;
let gameseq=[];
let userseq=[];
let started=false

document.addEventListener("keypress", function(){
    console.log("key pressed");
    if(started==false){
        started=true;
        randomlight();
    }
    
    
})
function flash(btn){
    btn.classList.add("flash")
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

function randomlight(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randnum=Math.floor(Math.random()*3);
    let randombutton=document.querySelector(`.${randcolor[randnum]}`);
    flash(randombutton);
    gameseq.push(randcolor[randnum]);

}
function checkAns(idx){
    // idx=level-1;
    if(userseq[idx]==gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(randomlight,500);  
        }
    }else{
        h2.innerText="Game Over press any key to restart"
        reset();

    }
}


function btnpress(){
    console.log(this);
    let btn=this;
    flash(btn);
    let element=btn.getAttribute("id");
    userseq.push(element);
    checkAns(userseq.length-1);
}
let allbtns=document.querySelectorAll(".bttn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
   
    
}