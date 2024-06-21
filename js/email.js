// Initialisez EmailJS avec votre service ID
emailjs.init('service_ewtruxb'); // Remplacez YOUR_SERVICE_ID par l'ID de votre service EmailJS

// Écoutez l'événement de soumission du formulaire
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Empêche le formulaire de se soumettre normalement

    // Récupérez les valeurs du formulaire à l'aide de getElementById
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const selection = document.getElementById('selection').value;
    const message = document.getElementById('message').value;

    // Créez l'objet formData avec les valeurs récupérées
    const formData = {
        nom: nom,
        email: email,
        selection: selection,
        message: message
    };

    // Envoyez l'e-mail via EmailJS avec les données du formulaire
    emailjs.send('service_ewtruxb', 'template_omtysp6', formData)
        .then(function(response) {
            console.log('E-mail envoyé avec succès !', response);
            alert('Votre message a été envoyé avec succès.');
            // Réinitialisez le formulaire ou effectuez d'autres actions nécessaires après l'envoi
            document.getElementById('contact-form').reset();
        }, function(error) {
            console.error('Erreur lors de l\'envoi de l\'e-mail :', error);
            alert('Une erreur est survenue lors de l\'envoi de votre message. Veuillez réessayer plus tard.');
        });
});

