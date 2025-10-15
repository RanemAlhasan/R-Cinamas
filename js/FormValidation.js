//   name: Ranem Al Hasan
//   id: 60305805
//   date: 30 - November - 2023 


//returns false if no value there 
function isEmpty(fieldId) {
    let element = document.getElementById(fieldId);

    if (element.value == "" || element.value == "+974") {
        return true;
    } else {
        return false;
    }
}

//returns false if any character is not a letter
function isLettersOnly(fieldId) {
    let element = document.getElementById(fieldId);
    let s = element.value.trim();

    for (let i = 0; i < s.length; i++) {
        if (!(s.charAt(i) >= 'a' && s.charAt(i) <= 'z') && !(s.charAt(i) >= 'A' && s.charAt(i) <= 'Z')) {
            return false;
        }
    }
    return true;
}

//returns false if any character is not a digit
function isDigitsOnly(fieldId) {
    let element = document.getElementById(fieldId);
    let s = element.value.trim();

    for (let i = 1; i < s.length; i++) {
        if (!(s.charAt(i) >= '0' && s.charAt(i) <= '9')) {
            return false;
        }
    }
    return true;
}

//return true if the number field has exactly 12 digits
function isQatariPhoneNum(fieldId){
    let element = document.getElementById(fieldId);

    if (element.value.length == 12) {
        return true;
    } else {
        return false;
    }
}

//returns false if the length less than 8
function isValidLength(fieldId) {
    let element = document.getElementById(fieldId);

    if (element.value.length < 8) {
        return false;
    } else {
        return true;
    }
}

//returns true if the string contains letters, digits and special characters
function isValidContent(fieldId) {
    let element = document.getElementById(fieldId);
    let s = element.value;

    let letters = false;
    let digits = false;
    let chars = false;

    for (let i = 0; i < s.length; i++) {
        if ((s.charAt(i) >= 'a' && s.charAt(i) <= 'z') || (s.charAt(i) >= 'A' && s.charAt(i) <= 'Z')) {
            letters = true;
        }

        if (s.charAt(i) >= '0' && s.charAt(i) <= '9') {
            digits = true;
        }

        if (!(s.charAt(i) >= 'a' && s.charAt(i) <= 'z') && !(s.charAt(i) >= 'A' && s.charAt(i) <= 'Z') && !(s.charAt(i) >= '0' && s.charAt(i) <= '9')) {
            chars = true;
        }
    }
    return (letters && digits && chars);
}

//returns true if two strings are the same
function isMatched(fieldId, confFieldId) {
    let field = document.getElementById(fieldId);
    let conf = document.getElementById(confFieldId);

    if (field.value == conf.value) {
        return true;
    } else {
        return false;
    }
}

//returns true if the email  has @, ends with .edu.qa, and there is at least one character before .
function isEmail(fieldId) {
    let email = document.getElementById("email").value;

    if (email.includes("@") && (email.indexOf("@") < email.indexOf(".")) && ((email.indexOf(".") - email.indexOf("@")) > 1) && email.endsWith(".edu.qa")) {
        return true;
    } else {
        return false;
    }
}

//returns true when the full name element has value and contains letters only
function validateFullName(fieldId) {

    let element = document.getElementById(fieldId);
    let fullNameError = document.getElementById("fullNameError");

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        fullNameError.textContent = "You must enter your full name here!";
        return false;
    } else if (!isLettersOnly(fieldId)) {
        element.style.border = "2px solid red";
        fullNameError.textContent = "Your name must contain letters only!";
        return false;
    } else {
        element.style.border = "";
        fullNameError.textContent = "";
        return true;
    }
}

//returns true when the username element has value and contains letters only
function validateUserName(fieldId) {

    let element = document.getElementById(fieldId);
    let usernameError = document.getElementById("usernameError");

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        usernameError.textContent = "You must enter your username here!";
        return false;
    } else if (!isLettersOnly(fieldId)) {
        element.style.border = "2px solid red";
        usernameError.textContent = "Your username must contain letters only!";
        return false;
    } else {
        element.style.border = "";
        usernameError.textContent = "";
        return true;
    }
}

//returns true if the password field has value and more than 8 characters and contains letters, digits, special characters
function validatePassword(fieldId) {

    let element = document.getElementById(fieldId);
    let passwordError = document.getElementById("passwordError");

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        passwordError.textContent = "You must enter your password here!";
        return false;
    } else if (!isValidLength(fieldId)) {
        element.style.border = "2px solid red";
        passwordError.textContent = "At least 8 characters!";
        return false;
    } else if (!isValidContent(fieldId)) {
        element.style.border = "2px solid red";
        passwordError.textContent = "At leaset one letter, one digits and one special character!";
        return false;
    } else {
        element.style.border = "";
        passwordError.textContent = "";
        return true;
    }
}

//returns true if the confirmation field has value and this value matched with the password
function validateConfirmation(passfieldId, conffieldId) {

    let element = document.getElementById(conffieldId);
    let confirmPasswordError = document.getElementById("confirmPasswordError");

    if (isEmpty(conffieldId)) {
        element.style.border = "2px solid red";
        confirmPasswordError.textContent = "You must confirm your password here!";
        return false;
    } else if (!isMatched(passfieldId, conffieldId)) {
        element.style.border = "2px solid red";
        confirmPasswordError.textContent = "Not matched with your password!";
        return false;
    } else {
        element.style.border = "";
        confirmPasswordError.textContent = "";
        return true;
    }
}

//returns true if the email field has value, has @, ends with .edu.qa, and there is at least one character before .
function validateEmail(fieldId) {

    let element = document.getElementById(fieldId);
    let emailError = document.getElementById("emailError");

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        emailError.textContent = "You must enter your E-mail address here!";
        return false;
    } else if (!isEmail(fieldId)) {
        element.style.border = "2px solid red";
        emailError.textContent = "Your E-mail address must have '@',ends with '.edu.qa', and at least one character before '.'!";
        return false;
    } else {
        element.style.border = "";
        emailError.textContent = "";
        return true;
    }
}

//returns true if the confirm email field has value, and matched with the emaiol field.
function validateConfirmEmail(fieldId){
    let element = document.getElementById(fieldId);
    let confirmEmailError = document.getElementById("confirmEmailError");

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        confirmEmailError.textContent = "You must confirm your E-mail address here!";
        return false;
    } else if(!isMatched(fieldId, "email")){
        element.style.border = "2px solid red";
        confirmEmailError.textContent = "Not matched with your E-mail address!";
        return false;
    } else{
        element.style.border = "";
        confirmEmailError.textContent = "";
        return true;
    }
}

//returns true if the phone number field has value, contains digits only and has exactly 12 digits
function validatePhoneNumber(fieldId){
    let element = document.getElementById(fieldId);
    let phoneNumError = document.getElementById("phoneNumError");

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        phoneNumError.textContent = "You must enter your phone number here!";
        return false; 
    } else if (!isDigitsOnly(fieldId)){
        element.style.border = "2px solid red";
        phoneNumError.textContent = "Your phone number must contain digits only!";
        return false;
    } else if (!isQatariPhoneNum(fieldId)){
        element.style.border = "2px solid red";
        phoneNumError.textContent = "Your phone number must have exactly 12 digits!";
        return false;
    } else{
        element.style.border = "";
        phoneNumError.textContent = "";
        return true;
    }
}

//returns true if the age field has value, contains digits only and the value is > 18 and < 100
function validateAge(fieldId){
    let element = document.getElementById(fieldId);
    let ageError = document.getElementById("ageError");

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        ageError.textContent = "You must enter your age here!";
        return false; 
    } else if (!isDigitsOnly(fieldId)){
        element.style.border = "2px solid red";
        ageError.textContent = "Your age must contain digits only!";
        return false;
    } else if (element.value < 18 || element.value > 100){
        element.style.border = "2px solid red";
        ageError.textContent = "Your age must be between 18 and 100!";
        return false;
    } else{
        element.style.border = "";
        ageError.textContent = "";
        return true;
    }
}

function validateBirthday(fieldId){

    let element = document.getElementById(fieldId);
    let age = parseInt(document.getElementById("age").value);
    let birthdayError = document.getElementById("birthdayError");

    let thisYear = new Date().getFullYear();
    let birthYear = new  Date(element.value).getFullYear();

    if(isEmpty(fieldId)){
        element.style.border = "2px solid red";
        birthdayError.textContent = "You must enter your birthday here!";
        return false; 
    } else if(thisYear - birthYear !== age){
        element.style.border = "2px solid red";
        birthdayError.textContent = "Your birthday is not matched with your age!";
        return false;
    } else{
        element.style.border = "";
        birthdayError.textContent = "";
        return true;
    }
}

function showPassword(){

    let pass = document.getElementById("password");

    if (pass.type === "password") {
        pass.type = "text"; 
    } else {
        pass.type = "password";
    }
}

function validateSignupForm() {
    let validFullname = validateFullName("fullName");
    let validUsername = validateUserName("username");
    let validPassword = validatePassword("password");
    let validConfPassword = validateConfirmation("password", "confirmPassword");
    let validEmail = validateEmail("email");
    let validPhoneNum = validatePhoneNumber("phoneNum");
    let validConfEmail = validateConfirmEmail("confirmEmail");
    let validAge = validateAge("age");
    let validBirthday = validateBirthday("birthday");

    let valid = false;

    if (validFullname && validUsername && validPassword && validConfPassword && validEmail && validPhoneNum && validConfEmail && validAge && validBirthday) {
        valid = true;
    }
    else {
        valid = false;
    }
    return valid;
}


/////////////////////////////////////////
// Login Form //
function validateLoginForm() {
    let validUsername = validateUserName("username");
    let validPassword = validatePassword("password");

    let valid = false;

    if (validUsername && validPassword) {
        valid = true;
    }
    else {
        valid = false;
    }
    return valid;
}


/////////////////////////////////////////
// Contact Form //
function validateMessage(fieldId){
    let element = document.getElementById(fieldId);
    let messageError = document.getElementById("messageError");

    element.value = element.value.trimStart();

    if (isEmpty(fieldId)) {
        element.style.border = "2px solid red";
        messageError.textContent = "You must enter your message here!";
        return false;
    } else {
        element.style.border = "";
        messageError.textContent = "";
        return true;
    }
}

function changeField(){
    let mail = document.getElementById("mailField");
    let phone = document.getElementById("phoneField");

    let mailRadio = document.getElementById("mail");
    let phoneRadio = document.getElementById("call");


    if(mailRadio.checked){
        mail.style.display = "grid";
        phone.style.display = "none";
    }

    if(phoneRadio.checked){
        phone.style.display = "grid";
        mail.style.display = "none";

    }
}

function validateMethod(){
    let methodError = document.getElementById("methodError");

    let mail = document.getElementById("mail");
    let call = document.getElementById("call");
    let sms = document.getElementById("sms");
    let whatsapp = document.getElementById("whatsapp");

    if (!mail.checked && !call.checked && !sms.checked && !whatsapp.checked) {
        methodError.textContent = "You must choose a method!";
        return false;
    } else {
        methodError.textContent = "";
        return true;
    }
}

function validateContactForm(){
    let validFullname = validateFullName("fullName");
    let validEmail = validateEmail("email");
    // let validPhoneNum = validatePhoneNumber("phoneNum");
    let validMessage = validateMessage("message");
    let validMethod = validateMethod("")

    let valid = false;

    if (validFullname && validEmail && validMessage && validMethod) {
        valid = true;
    }
    else {
        valid = false;
    }
    return valid;
}