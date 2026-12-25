
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// TYPING TEXT ANIMATION

const words = [
    "Digital Experiences",
    "Web Applications",
    "Creative Solutions",
    "Modern Websites"
];

let wordIndex = 0;

const typingText = document.getElementById("typingText");

setInterval(() => {

    wordIndex = (wordIndex + 1) % words.length;

    typingText.style.opacity = 0;

    setTimeout(() => {

        typingText.textContent = words[wordIndex];

        typingText.style.opacity = 1;

    }, 250);

}, 2500);


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".about-card, .skill-card, .project-card, .timeline-content, .education-card, .contact-card"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}
