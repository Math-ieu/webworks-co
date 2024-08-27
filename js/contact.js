const form = document.getElementById('contact-form');

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Récupération des valeurs du formulaire
    const nom = document.getElementById('nom').value.trim();
    const email = document.getElementById('email').value.trim();
    const selection = document.getElementById('selection').value;
    const message = document.getElementById('message').value.trim();

    // Récupération de la date si l'élément existe
    const dateInput = document.getElementById('date1_');
    let date1 = '';
    if (dateInput) {
        date1 = dateInput.value.trim();
    }
    

    // Validation Regex
    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const messageRegex = /^.{5,}$/;
    const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
    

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

    if (date1) {
        // Vérification du format de la date
        if (!dateRegex.test(date1)) {
            showPopup("Date invalide. Veuillez entrer une date au format YYYY-MM-DD.");
            return;
        }
    
        // Conversion de la date au format YYYY-MM-DD pour la comparaison
    const [month, day, year] = date1.split('/').map(Number);
    const inputDate = new Date(year, month - 1, day); // Mois est indexé à partir de 0
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to midnight for comparison

    if (inputDate < today) {
        showPopup("Date invalide. La date doit être aujourd'hui ou dans le futur.");
        return;
    }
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
