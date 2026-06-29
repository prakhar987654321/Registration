let form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();
    let firstName = document.getElementById("firstName");
    let lastName = document.getElementById("lastName");
    let age = document.getElementById("age");
    let address = document.getElementById("address");
    let contact = document.getElementById("contact");
    let email = document.getElementById("email");
    let idProof = document.getElementById("idProof");
    let file = document.getElementById("file");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");


    let firstNameError = document.getElementById("firstNameError");
    let lastNameError = document.getElementById("lastNameError");
    let ageError = document.getElementById("ageError");
    let addressError = document.getElementById("addressError");
    let genderError = document.getElementById("genderError");
    let contactError = document.getElementById("contactError");
    let emailError = document.getElementById("emailError");
    let idProofError = document.getElementById("idProofError");
    let fileError = document.getElementById("fileError");
    let vegetableError = document.getElementById("vegetableError");
    let fruitError = document.getElementById("fruitError");
    let passwordError = document.getElementById("passwordError");
    let confirmPasswordError = document.getElementById("confirmPasswordError");

    // Remove old errors
    firstNameError.innerHTML = "";
    lastNameError.innerHTML = "";
    ageError.innerHTML = "";
    addressError.innerHTML = "";
    genderError.innerHTML = "";
    contactError.innerHTML = "";
    emailError.innerHTML = "";
    idProofError.innerHTML = "";
    fileError.innerHTML = "";
    vegetableError.innerHTML = "";
    fruitError.innerHTML = "";
    passwordError.innerHTML = "";
    confirmPasswordError.innerHTML = "";

    let valid = true;

    // First Name
    if (firstName.value.trim() == "") {
        firstNameError.innerHTML = "First Name is required";
        valid = false;
    }

    // Last Name
    if (lastName.value.trim() == "") {
        lastNameError.innerHTML = "Last Name is required";
        valid = false;
    }

    // Age
    if (age.value == "") {
        ageError.innerHTML = "Age is required";
        valid = false;
    } else if (age.value < 18 || age.value > 100) {
        ageError.innerHTML = "Age must be between 18 and 100";
        valid = false;
    }

    // Address
    if (address.value.trim() == "") {
        addressError.innerHTML = "Address is required";
        valid = false;
    }

    // Gender
    let gender = document.querySelector('input[name="gender"]:checked');

    if (gender == null) {
        genderError.innerHTML = "Please select gender";
        valid = false;
    }

    // Contact
    let contactPattern = /^[0-9]{10}$/;

    if (contact.value.trim() == "") {
        contactError.innerHTML = "Contact Number is required";
        valid = false;
    }
    else if (!contactPattern.test(contact.value)) {
        contactError.innerHTML = "Enter valid 10 digit number";
        valid = false;
    }

    // Email
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email.value.trim() == "") {
        emailError.innerHTML = "Email is required";
        valid = false;
    }
    else if (!emailPattern.test(email.value)) {
        emailError.innerHTML = "Invalid Email";
        valid = false;
    }

    // ID Proof
    if (idProof.value == "") {
        idProofError.innerHTML = "Select ID Proof";
        valid = false;
    }

    // File
    if (file.files.length == 0) {
        fileError.innerHTML = "Upload a file";
        valid = false;
    }

    // Vegetables
    let vegetables = document.querySelectorAll(".vegetable:checked");

    if (vegetables.length == 0) {
        vegetableError.innerHTML = "Select at least one vegetable";
        valid = false;
    }

    // Fruits
    let fruits = document.querySelectorAll(".fruit:checked");

    if (fruits.length == 0) {
        fruitError.innerHTML = "Select at least one fruit";
        valid = false;
    }

    // Password
    if (password.value == "") {
        passwordError.innerHTML = "Password is required";
        valid = false;
    }
    else if (password.value.length < 8) {
        passwordError.innerHTML = "Password must be at least 8 characters";
        valid = false;
    }

    // Confirm Password
    if (confirmPassword.value == "") {
        confirmPasswordError.innerHTML = "Confirm Password is required";
        valid = false;
    }
    else if (password.value != confirmPassword.value) {
        confirmPasswordError.innerHTML = "Passwords do not match";
        valid = false;
    }

    if (valid) {
        form.submit();
    }

});