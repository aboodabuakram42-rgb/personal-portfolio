
// Welcome message
console.log("Welcome to Abdalrahman's Portfolio!");

// Select all navigation links
const navLinks = document.querySelectorAll("nav a");

// Add click interaction
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("You clicked: " + link.textContent);
    });
});

// Current year in footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        "© " + new Date().getFullYear() +
        " Abdalrahman Mansour. All Rights Reserved.";
}

// Welcome interaction
const welcomeButton = document.querySelector(".hero .btn");

if (welcomeButton) {
    welcomeButton.addEventListener("click", function() {
        console.log("Welcome to my portfolio!");
    });
}
