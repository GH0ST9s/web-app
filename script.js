//Forn Inputs
const form = document.forms["registration"];
const fullname = form["fullname"];
const email = form["email"];
const password = form["password"];
const confirmPassword = form["confirmPassword"];
const terms = form["terms"];

//Error Display Elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");


//Form Validation
form.addEventListener("submit", function(event) {
    let isValid = true;

    //Reset Error Messages
    nameError.innerText = "";
    emailError.innerText = "";
    passwordError.innerText = "";
    confirmPasswordError.innerText = "";

    //Full Name Validation
    if(fullname.value.trim() === ""){
        nameError.innerText = "Name must be filled out!";
        isValid = false;
    }

    //Email Validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(email.value.trim() === ""){
        emailError.innerText = "Email must be filled out!";
        isValid = false;
    } else if(!email.value.match(emailPattern)){
        emailError.innerText = "Please enter a valid email address!";
        isValid = false;
    }

    //Password Validation
    if(password.value.trim() === ""){
        passwordError.innerText = "Password must be filled out!";
        isValid = false;
    } else if (password.value.length < 8) {
        passwordError.innerText = "Password must be at least 8 characters long!";
        isValid = false;
    } else if(password.value !== confirmPassword.value) {
        confirmPasswordError.innerText = "Passwords do not match!";
        isValid = false;
    }

    //Terms and Conditions Validation
    let button = document.getElementById("form-btn");
    if(!terms.checked) {
        button.disabled = true;
        isValid = false;
    }

    if(!isValid) {
        event.preventDefault();
    }
})