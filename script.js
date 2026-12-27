
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function() {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("open");
    });
});

document.getElementById("appointmentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    const whatsappMessage =
        `Hello Bright Bites Dental Care!
Name: ${name}
Phone: ${phone}
Treatment: ${service}
Message: ${message}`;

    const url = "https://wa.me/916375658700?text="
        + encodeURIComponent(whatsappMessage);

    window.open(url, "_blank");
});
