


document.getElementById("contactForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let valid = true;

    let firstName = document.getElementById("firstName");
    let lastName = document.getElementById("lastName");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let country = document.getElementById("country");
    let message = document.getElementById("message");

    let success = document.getElementById("successMessage");

    // Clear previous errors
    document.querySelectorAll(".error").forEach(function (error) {
        error.innerText = "";
    });

    success.innerText = "";

    function showError(input, text) {
        input.nextElementSibling.innerText = text;
        valid = false;
    }

    // NAME VALIDATION (Only Alphabets)
    let namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

    if (firstName.value.trim() === "") {
        showError(firstName, "First name is required.");
    }
    else if (!namePattern.test(firstName.value.trim())) {
        showError(firstName, "Name must contain letters only.");
    }

    if (lastName.value.trim() === "") {
        showError(lastName, "Last name is required.");
    }
    else if (!namePattern.test(lastName.value.trim())) {
        showError(lastName, "Name must contain letters only.");
    }

    // EMAIL VALIDATION
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (email.value.trim() === "") {
        showError(email, "Email is required.");
    }
    else if (!emailPattern.test(email.value.trim())) {
        showError(email, "Enter a valid email address with @ and domain.");
    }

    // PHONE VALIDATION
    let phonePattern = /^(\+92|0)?3[0-9]{9}$/;
    let cleanPhone = phone.value.replace(/[\s-]/g, "");

    if (phone.value.trim() === "") {
        showError(phone, "Phone number is required.");
    }
    else if (!phonePattern.test(cleanPhone)) {
        showError(phone, "Enter a valid Pakistani mobile number.");
    }

    // COUNTRY VALIDATION
    if (country.value.trim() === "") {
        showError(country, "Please select your country.");
    }

    // MESSAGE IS OPTIONAL

    // FINAL SUBMISSION
    if (valid) {

        success.innerText = "Thank you! Your message has been submitted.";

        document.getElementById("contactForm").reset();
    }

});
let visitors = localStorage.getItem("alpineVisitors");

if (visitors === null) {
    visitors = 1;
} else {
    visitors = Number(visitors) + 1;
}

localStorage.setItem("alpineVisitors", visitors);

document.getElementById("visitorCount").innerText = visitors;
