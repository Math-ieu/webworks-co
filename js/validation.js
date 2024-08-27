document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Récupération des valeurs du formulaire
    const nom = document.getElementById('nom').value.trim();
    const email = document.getElementById('email').value.trim();
    const selection = document.getElementById('selection').value;
    const message = document.getElementById('message').value.trim();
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

    let validationMessage = "";

    if (!nameRegex.test(nom)) {
        validationMessage = "Nom invalide. Veuillez entrer un nom valide.";
    } else if (!emailRegex.test(email)) {
        validationMessage = "Email invalide. Veuillez entrer une adresse email valide.";
    } else if (!messageRegex.test(message)) {
        validationMessage = "Message trop court. Veuillez entrer un message d'au moins 5 caractères.";
    } else if (date1 && !dateRegex.test(date1)) {
        validationMessage = "Date invalide. Veuillez entrer une date au format MM/DD/YYYY.";
    } else {
        const [month, day, year] = date1.split('/').map(Number);
        const inputDate = new Date(year, month - 1, day);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (inputDate < today) {
            validationMessage = "Date invalide. La date doit être aujourd'hui ou dans le futur.";
        }
    }

    if (validationMessage) {
        showValidationPopup(validationMessage);
    } else {
        sendEmail(nom, email, selection, message);
        closeFormPopup();
        showValidationPopup("Service envoyé avec succès !");
    }
});

function sendEmail(nom, email, selection, message) {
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
        response => showValidationPopup("Email envoyé avec succès!"),
        error => showValidationPopup("Une erreur est survenue lors de l'envoi de l'email.")
    );
}

function showValidationPopup(message) {
    const validationMessage = document.getElementById('validation-message');
    validationMessage.textContent = message;
    document.getElementById('validation_popup').style.display = 'block';
    document.getElementById('validation_popup_overlay').style.display = 'block';
}

function closeValidationPopup() {
    document.getElementById('validation_popup').style.display = 'none';
    document.getElementById('validation_popup_overlay').style.display = 'none';
}

function closeFormPopup() {
    document.getElementById('web_popup').style.display = 'none';
    document.getElementById('web_popup_overlay').style.display = 'none';
}

document.getElementById('validation-ok-btn').addEventListener('click', function() {
    closeValidationPopup();
});

document.getElementById('close-validation-popup-btn').addEventListener('click', function() {
    closeValidationPopup();
});
