document.addEventListener('DOMContentLoaded', function() {
    // Récupérer les données du quiz
    const username = localStorage.getItem('quizUsername');
    const finalScore = localStorage.getItem('quizFinalScore');
    const totalQuestions = localStorage.getItem('quizTotalQuestions');
    
    // Éléments HTML
    const scoreElement = document.getElementById('scoreElement');
    const participantElement = document.getElementById('Participant');
    const downloadButton = document.getElementById('download');
    const scoreCard = document.getElementById('finalScoreTemplate');
    // Afficher les données
    if (username) {
        participantElement.textContent = username;
    }
    
    if (finalScore && totalQuestions) {
        scoreElement.textContent = `${finalScore}/${totalQuestions * 10}`;
    }
    
   // Fonction pour télécharger en PNG
   downloadButton.addEventListener('click', function() {
    downloadAsPNG(scoreCard, username);
});

// Fonction pour télécharger en PNG
function downloadAsPNG(element, name) {
    // Ajouter un style temporaire pour une meilleure capture
    const originalStyles = {
        boxShadow: element.style.boxShadow,
        transform: element.style.transform
    };
    
    element.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.5)';
    element.style.transform = 'scale(1.02)';
    
    // Utiliser html2canvas pour capturer l'élément
    html2canvas(element, {
        scale: 3, // Haute résolution
        backgroundColor: null,
        logging: false,
        useCORS: true
    }).then(canvas => {
        // Réinitialisation des styles
        element.style.boxShadow = originalStyles.boxShadow;
        element.style.transform = originalStyles.transform;
        
        // Convertir le canvas en image PNG
        const imgData = canvas.toDataURL('image/png');
        
        // Créer un lien de téléchargement
        const link = document.createElement('a');
        link.href = imgData;
        link.download = `score_quizzzer_${name}.png`;
        
        // Déclencher le téléchargement
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Animation de feedback
        showDownloadSuccess();
    }).catch(error => {
        console.error('Erreur lors de la capture:', error);
        alert('Erreur lors du téléchargement. Veuillez réessayer.');
    });
}

function showDownloadSuccess() {
    downloadButton.innerHTML = '<span>✅ Téléchargé !</span>';
    downloadButton.classList.add('bg-green-500');
}


});