const form = document.getElementById('contact-form');

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Récupération des valeurs du formulaire
    const nom = document.getElementById('nom').value.trim();
    const email = document.getElementById('email').value.trim();
    const selection = document.getElementById('selection').value;
    const message = document.getElementById('message').value.trim();
    const dateInput = document.getElementById('date1_').value.trim();

    

    // Validation Regex
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const messageRegex = /^.{5,}$/;

    if (!nameRegex.test(nom)) {
        showPopup("Nom invalide. Veuillez entrer un nom valide.");
        return;
    }

    if (!emailRegex.test(email)) {
        showPopup("Email invalide. Veuillez entrer une adresse email valide.");
        return;
    }

    if (!messageRegex.test(message)) {
        showPopup("Message trop court. Veuillez entrer un message d'au moins 5 caractères.");
        return;
    }

    // Envoi de l'email
    Email.send({
        Host: "smtp.elasticemail.com",
        Port: 2525,
        Username: "consultingwebworks@gmail.com",
        Password: "C1C82EF1392FA310ACD85D9C3D4193064E3F",
        To: "consultingwebworks@gmail.com",
        From: "consultingwebworks@gmail.com",
        Subject: selection,
        Body: `Nom: ${nom}<br>Email: ${email}<br>Service: ${selection}<br>Message: ${message}`
    }).then(
        response => showPopup("Email envoyé avec succès!"),
        error => showPopup("Une erreur est survenue lors de l'envoi de l'email.")
    );
});

// Fonction pour afficher le popup
function showPopup(message) {
    const popup = document.getElementById('popup');
    const popupMessage = document.getElementById('popup-message');
    popupMessage.textContent = message;
    popup.style.display = "block";
}

// Fermer le popup lorsqu'on clique sur le bouton "OK"
document.getElementById('popup-close').addEventListener('click', function() {
    document.getElementById('popup').style.display = "none";
});
