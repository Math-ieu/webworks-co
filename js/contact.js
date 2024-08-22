// Récupérez les valeurs du formulaire à l'aide de getElementById
const nom = document.getElementById('nom').value;
const email = document.getElementById('email').value;
const selection = document.getElementById('selection');
const selectedValue = selection.options[selection.selectedIndex].value;
const message = document.getElementById('message').value;
const form = document.querySelector("form");


function sendEmail() {
    Email.send({
        Host: "smtp.elasticemail.com",
        Port:2525,
        Username: "consultingwebworks@gmail.com",
        Password: "C1C82EF1392FA310ACD85D9C3D4193064E3F",
        To: "consultingwebworks@gmail.com",
        From: "consultingwebworks@gmail.com",
        Subject: selectedValue,
        Body: ``
    }).then(
        message => alert(message)
    );
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendEmail();
});