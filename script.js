
console.log("Welcome to SolarCare Website!");

// SHOW / HIDE PASSWORD

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye-slash"></i>'

    } else {

        passwordInput.type = "password";

        togglePassword.innerHTML =
            '<i class="fa-solid fa-eye"></i>';

    }

});

// LOGIN FORM VALIDATION

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = passwordInput.value;

    if (email === "" || password === "") {

        alert("Please enter your email and password.");

        return;

    }

    alert("Frontend validation successful! Backend login is not connected yet.");

});




// CONTACT FORM

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form values

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const subject = document.getElementById("subject").value;

    const message = document.getElementById("message").value.trim();

    // Validation

    if (!name || !email || !phone || !subject || !message) {

        formMessage.innerHTML =
            "Please fill in all required fields.";

        formMessage.style.color = "red";

        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        formMessage.innerHTML =
            "Please enter a valid 10-digit phone number.";

        formMessage.style.color = "red";

        return;

    }

    // Frontend success message only

    formMessage.innerHTML =
        "Your form is valid! Backend connection is pending.";

    formMessage.style.color = "green";

    contactForm.reset();

});


const bookingForm = document.getElementById("bookingForm");
const bookingDate = document.getElementById("bookingDate");

// Past date select karne se rokna
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// Form submit
bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("serviceType").value;
    const message = document.getElementById("bookingMessage");

    // Mobile validation
    const mobilePattern = /^[6-9]\d{9}$/;

    if (!mobilePattern.test(mobile)) {
        message.style.color = "red";
        message.innerText = "Please enter a valid 10-digit Indian mobile number.";
        return;
    }

    if (name.length < 3) {
        message.style.color = "red";
        message.innerText = "Please enter your full name.";
        return;
    }

    if (!email.includes("@")) {
        message.style.color = "red";
        message.innerText = "Please enter a valid email address.";
        return;
    }

    if (!service) {
        message.style.color = "red";
        message.innerText = "Please select a service.";
        return;
    }

    // Frontend demo only
    message.style.color = "green";
    message.innerText =
        "Your form is valid! Backend connection is pending. Booking has not been saved yet.";

});