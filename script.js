let nameError = document.getElementById("name-error");
let phoneError = document.getElementById("phone-error");
let emailError = document.getElementById("email-error");
let msgError = document.getElementById("msg-error");
let submitError = document.getElementById("submit-error");


// Name Validation
function validateName(){

    let name = document.getElementById("contact-name").value;

    if(name.length === 0){
        nameError.innerHTML = "Name is required";
        return false;
    }


    if(!name.match(/^[A-Za-z ]+$/)){
        nameError.innerHTML = "Enter valid name";
        return false;
    }


    nameError.innerHTML =
    '<i class="fa-regular fa-circle-check"></i>';

    return true;
}


// Phone Validation

function validatePhone(){

    let phone =
    document.getElementById("val-ph").value;


    if(phone.length === 0){
        phoneError.innerHTML =
        "Phone number is required";

        return false;
    }


    if(!phone.match(/^[0-9]{10}$/)){

        phoneError.innerHTML =
        "Enter valid 10 digit number";

        return false;
    }


    phoneError.innerHTML =
    '<i class="fa-regular fa-circle-check"></i>';

    return true;
}


// Email Validation

function validateEmail(){

    let email =
    document.getElementById("val-mail").value;


    if(email.length===0){

        emailError.innerHTML =
        "Email is required";

        return false;
    }


    let pattern =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;


    if(!email.match(pattern)){

        emailError.innerHTML =
        "Enter valid email";

        return false;
    }


    emailError.innerHTML =
    '<i class="fa-regular fa-circle-check"></i>';

    return true;
}


// Message Validation

function validateMessage(){

    let message =
    document.getElementById("valMsg").value;


    if(message.length < 10){

        msgError.innerHTML =
        "Minimum 10 characters required";

        return false;
    }


    msgError.innerHTML =
    '<i class="fa-regular fa-circle-check"></i>';

    return true;
}


// Submit Validation

function formValidation(){

    if(
        !validateName() ||
        !validatePhone() ||
        !validateEmail() ||
        !validateMessage()
    ){

        submitError.innerHTML =
        "Please fix all errors before submitting";

        return false;
    }


    submitError.style.color = "green";

    submitError.innerHTML =
    "Form submitted successfully ✔";

    return false; // stop page refresh for demo
}