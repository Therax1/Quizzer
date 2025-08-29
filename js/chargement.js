// First typerwritter animation

// // // // // //

document.addEventListener("DOMContentLoaded", ()=>{
    const messages = [
        "Chargement des ressources...",
        "Accès anticipé",
        "Lancement de la partie..."
      ];
      
      localStorage.setItem('quizTotalQuestions', 10)
      const loaderText = document.getElementById("fake-message");
      
      let index = 0;
      
      function showNextMessage() {
        if (index < messages.length) {
          loaderText.innerHTML = `<p class="text-xs title poppins font-bold italic">${messages[index]}</p>`;
          index++;
          setTimeout(showNextMessage, 500); // change de message toutes les 2s
        } else {
          window.location.href = "./Questions.html";
        }
      }
      
      showNextMessage();
})
  