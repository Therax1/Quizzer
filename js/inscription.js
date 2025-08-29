
document.addEventListener('DOMContentLoaded', ()=>{
    const input = document.getElementById('name')
    const form = document.querySelector("form")
    const submitBtn = document.getElementById("startBtn")

    form.addEventListener("submit", (event)=>{
        event.preventDefault(); 
        if(input.value){
            localStorage.setItem('quizUsername', input.value);
            window.location.href = "../pages/Chargement.html"
        }else{
            alert("Veuillez entrer un nom d'utilisateur pour continuer")
        }
    })


})

