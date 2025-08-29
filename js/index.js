document.addEventListener("DOMContentLoaded", ()=>{
    const welcome = document.querySelector(".welcome-message")
    const IntroduceBtn = document.getElementById("introduceBtn")

    let i = 0;
    const message = "Bienvenue sur Quizzer";

    function TypeWritter(){
    if(i<message.length){
        welcome.textContent += message[i];
        i++;
        setTimeout(TypeWritter, 40);
    }
    }

    TypeWritter();

})