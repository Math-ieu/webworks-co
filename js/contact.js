// Récupérez les valeurs du formulaire à l'aide de getElementById
const nom = document.getElementById('nom').value;
const email = document.getElementById('email').value;
const selection = document.getElementById('selection');
var selectedValue = selection.options[selection.selectedIndex].value;
const message = document.getElementById('message').value;
const form = document.querySelector("form");


function sendEmail() {
    Email.send({
        Host: "smtp.elasticemail.com",
        Username: "mathieuakakpodjakpata@gmail.com",
        Password: "579970A5107EBD6B5D92C4E8B88B72E6D44B",
        To: 'mathieuakakpodjakpata@gmail.com',
        From: "mathieuakakpodjakpata@gmail.com",
        Subject: selectedValue,
        Body: ``
    }).then(
        message => alert(message)
    );
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    // sendEmail();
    console.log(selectedValue);
});