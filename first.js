let userscore=0;
let comscore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#Computer-score");

const gencomputerchoice=()=>
{
    const options=["rock","paper","scissor"];
    const index=Math.floor(Math.random()*3);
    return options[index];
}
const drawgame=()=>
{
    msg.innerText="Game was Draw. Play again";
    msg.style.backgroundColor="#081b31";
}
const showwinner=(userwin,userchoice,compchoice)=>
{
    if(userwin)
    {
        userscore++;
        userscorepara.innerText=userscore;
        msg.innerText=`You win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else
    {
        comscore++;
        compscorepara.innerText=comscore;
        msg.innerText=`You lose! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userchoice)=>
{
    const compchoice=gencomputerchoice();
    if(userchoice===compchoice)
    {
        drawgame();
    }
    else
    {
        let userwin=true;
        if(userchoice==="rock")
        {
            userwin=compchoice==="paper"?false:true;
        }
        else if(userchoice==="paper")
        {
            userwin=compchoice==="scissor"?false:true;
        }
        else
        {
            userwin=compchoice==="rock"?false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        console.log("choice was clicked ",userchoice);
        playGame(userchoice);
    })
})