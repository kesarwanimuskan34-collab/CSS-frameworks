// AOS Animation
AOS.init({
    duration: 1000,
    once: true
});

// Typing Animation
const text = [
    "BCA IBM Student",
    "Frontend Developer",
    "Web Designer",
    "Bootstrap Learner"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if (letter.length === currentText.length) {

        setTimeout(() => {

            index = 0;
            count++;
            type();

        }, 1500);

    } else {

        setTimeout(type, 100);

    }

})();


// Dark Mode

const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        darkBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    } else {

        darkBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

});


// Navbar Active Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


// Contact Form

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank You! Your message has been sent successfully.");

    form.reset();

});


// Image Hover Effect

const image = document.querySelector(".profile-img");

image.addEventListener("mouseover", () => {

    image.style.transform = "scale(1.08)";

});

image.addEventListener("mouseout", () => {

    image.style.transform = "scale(1)";

});


// Smooth Fade-in Effect

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});