import { questions } from "./datas.js"; // Assure-toi de l'extension .js


document.addEventListener("DOMContentLoaded", function() {
    // Récuperation des éléments de l' UI
    const timerBar = document.getElementById("timer-bar");
    const timerProgress = document.getElementById("timer-progress");
    const answerButtons = document.querySelectorAll('button[id^="answer-"]');
    const resultMessage = document.getElementById("result-message");
    const scoreElement = document.querySelector('.title');
    
    const body = document.querySelector('body')
    
    // Je récupère les réponses et les questions et les Images
    const questionElement = document.getElementById("q");
    const answer1Element = document.getElementById("r1");
    const answer2Element = document.getElementById("r2");
    const answer3Element = document.getElementById("r3");
    const answer4Element = document.getElementById("r4");
    const questionImage = document.querySelector('#img');
    
    // Initialisation des variables
    
    const totalTime = 10000;
    const interval = 50;
    let timeLeft = totalTime;
    let timer;
    let currentQuestionIndex = 0;
    let correctAnswerId = "";
    let score = 0;
    
    // Charger une question
    function loadQuestion(index) {
        const question = questions[index];
        
        // Mettre à jour le contenu
        questionElement.textContent = question.problem;
        answer1Element.textContent = question.reponse1;
        answer2Element.textContent = question.reponse2;
        answer3Element.textContent = question.reponse3;
        answer4Element.textContent = question.reponse4;
        
        // Mettre à jour l'image si elle existe
        if (question.image) {
            questionImage.src = question.image;
            questionImage.style.display = 'block';
        } else {
            questionImage.style.display = 'none';
        }
        
        // Déterminer l'ID de la bonne réponse
        correctAnswerId = getCorrectAnswerId(question.answer, question);
        
        // Réinitialiser le timer et l'interface
        resetInterface();
        startTimer();
    }

    // Trouver l'ID de la bonne réponse
    function getCorrectAnswerId(correctAnswer, question) {
        if (question.reponse1 === correctAnswer) return "answer-1";
        if (question.reponse2 === correctAnswer) return "answer-2";
        if (question.reponse3 === correctAnswer) return "answer-3";
        if (question.reponse4 === correctAnswer) return "answer-4";
        return "";
    }

    // Réinitialiser l'interface pour une nouvelle question
    function resetInterface() {
        timeLeft = totalTime;
        if (timerBar) timerBar.value = 100;
        
        // Réactiver les boutons et reset les styles
        answerButtons.forEach(button => {
            button.disabled = false;
            button.classList.remove('bg-green-500', 'text-white', 'bg-red-500');
        });
        
        // Cacher le message de résultat
        resultMessage.classList.add('hidden');
        body.classList.remove('bg-correct', 'bg-incorrect');
    }

    // Démarrer le timer
    function startTimer() {
        clearInterval(timer); // Clear any existing timer
        timer = setInterval(() => {
            timeLeft -= interval;
            const progress = (timeLeft / totalTime) * 100;
            
            if (timerBar) timerBar.value = progress;
            if (timerProgress) timerProgress.style.width = progress + '%';
            
            if (timeLeft <= 0) {
                stopTimer();
                handleTimeOut();
            }
        }, interval);
    }

    // Stopper le timer
    function stopTimer() {
        clearInterval(timer);
    }

    // Gérer le timeout
    function handleTimeOut() {
        answerButtons.forEach(button => {
            button.disabled = true;
            // if (button.id === correctAnswerId) {
            //     button.classList.add('bg-green-500', 'text-white');
            // }
        });
        
        showResult(false, "⏰ Temps écoulé !");
        
        // Passer à la question suivante après un délai
        setTimeout(nextQuestion, 2000);
    }

    // Afficher le résultat
    function showResult(isCorrect, message) {
        resultMessage.classList.remove('hidden');
        resultMessage.textContent = message;
        resultMessage.className = isCorrect ? 
            'mt-4 text-lg font-bold text-green-500' : 
            'mt-4 text-lg font-bold text-red-500';
        
        if (isCorrect) {
            score += 10;
            scoreElement.textContent = `Score : ${score} points`;
        }
    }

    // Passer à la question suivante
    function nextQuestion() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < questions.length) {
            loadQuestion(currentQuestionIndex);
        } else {
            // Fin du quiz
            localStorage.setItem('quizFinalScore', score)
            window.location.href = "../pages/dashboard.html"
        }
    }

    // Gérer le clic sur une réponse
    function handleAnswerClick(event) {
        const selectedAnswerId = event.target.id;
        const isCorrect = selectedAnswerId === correctAnswerId;
        
        stopTimer();
        
        // Désactiver tous les boutons et colorer
        answerButtons.forEach(button => {
            button.disabled = true;
            // if (button.id === correctAnswerId) {
            //     button.classList.add('outline-green-300', 'text-white');
            // } else if (button.id === selectedAnswerId && !isCorrect) {
            //     button.classList.add('outline-red-300', 'text-white');
            // }
        });
        
        if (isCorrect) {
            showResult(true, "✅ Bonne réponse ! +10 points");
            body.classList.add('bg-correct');
        } else {
            showResult(false, "❌ Mauvaise réponse !");
            body.classList.add('bg-incorrect');
        }
        
        // Passer à la question suivante après un délai
        setTimeout(nextQuestion, 2000);
    }

    // Ajouter les écouteurs d'événements
    answerButtons.forEach(button => {
        button.addEventListener('click', handleAnswerClick);
    });

    // Démarrer avec la première question
    loadQuestion(currentQuestionIndex);
});