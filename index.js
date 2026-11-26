
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

// Set current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Set minimum booking date
const dateInput = document.getElementById("travelDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// Booking form
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const date = dateInput.value;
    const passengers = document.getElementById("passengers").value;

    const message = document.getElementById("bookingMessage");

    if (from.toLowerCase() === to.toLowerCase()) {
        message.textContent =
            "Departure and destination must be different.";
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");

    if (!date || selectedDate < new Date(localToday + "T00:00:00")) {
        message.textContent = "Please select a valid travel date.";
        return;
    }

    const booking = {
        departure: from,
        destination: to,
        travelDate: date,
        passengers: passengers
    };

    sessionStorage.setItem("busBooking", JSON.stringify(booking));

    message.textContent =
        "Your journey details have been recorded in this session. Please contact our team to confirm availability.";
});

// Contact form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value;
    const message = document.getElementById("contactMessage").value.trim();

    const status = document.getElementById("contactStatus");

    if (!name || !email || !message) {
        status.textContent = "Please complete all required fields.";
        return;
    }

    const inquiry = {
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString()
    };

    const inquiries = JSON.parse(
        localStorage.getItem("busInquiries") || "[]"
    );

    inquiries.push(inquiry);

    localStorage.setItem("busInquiries", JSON.stringify(inquiries));

    status.textContent =
        "Inquiry saved in this browser. Please connect a backend to receive it as a company.";

    contactForm.reset();
});
