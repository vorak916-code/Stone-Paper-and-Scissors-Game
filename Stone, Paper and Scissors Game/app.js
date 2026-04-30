let useScore=0;
let comScore=0;

const choices=document.querySelectorAll('.choice');
const msg=document.querySelector("#msg");

const userScorePare = document.querySelector("#user-score");
const comScorePare = document.querySelector("#comp-score");


const genCompChoice = () => {
     const options = ["rock","paper","scissors"];
     const randIdx=Math.floor(Math.random() * 3);
     return options[randIdx];

}

const drawGame = () => {
   
    msg.innerText ="game was draw.play again"
     document.querySelector("#msg").style.backgroundColor="blueviolet";

}

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        useScore++
        userScorePare.innerText=useScore;
       // console.log("you win!");
         msg.innerText =`You Win! your ${userChoice} beats ${compChoice}`;
        document.querySelector("#msg").style.backgroundColor="green";

    }else{
        comScore++
        comScorePare.innerText=comScore;
        //console.log("you lose");
        msg.innerText =`You lost. ${compChoice} beats your ${userChoice}`;
        document.querySelector("#msg").style.backgroundColor="red";

    }
};

const playGame = (userChoice) => {
     //generate computer choice
     const compChoice=genCompChoice();
   

     if(userChoice === compChoice){
            drawGame();
     }else{
        let userWin = true;
        if(userChoice === "rock"){
            //scissors,paper
           userWin = compChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
           //rock,scissors
           userWin = compChoice === "scissors" ? false : true;     
        }else{
            //rock,paper
            userWin=compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
     }
};

choices.forEach((choices) =>{
    choices.addEventListener("click",() =>{
        const userchoise=choices.getAttribute("id");
        console.log("choice is clicked",userchoise);
        playGame(userchoise);
        
    });
});