AOS.init({
    duration: 1000,
    once: true
});

new Typed(".typing", {

    strings: [

        "AI Full Stack Developer",

        "Frontend Developer",

        "React Developer",

        "MERN Stack Developer",

        "Freelancer"

    ],

    typeSpeed: 80,

    backSpeed: 50,

    backDelay: 1500,

    loop: true

});



// Scroll Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};





// =============================
// EMAIL JS
// =============================

emailjs.init({
    publicKey: "huyKQ4T12ncjCbgcC"
});

const contactForm = document.getElementById("contact-form");
const sendBtn = document.getElementById("sendBtn");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    sendBtn.innerHTML = "Sending...";
    sendBtn.disabled = true;

    emailjs.sendForm(
        "service_k2eyuc7",
        "template_vn5igmx",
        this
    )

    .then(function () {

        alert("✅ Message Sent Successfully!");

        contactForm.reset();

        sendBtn.innerHTML = "Send Message";
        sendBtn.disabled = false;

    })

    .catch(function (error) {

        console.log(error);

        alert("❌ Failed to send message!");

        sendBtn.innerHTML = "Send Message";
        sendBtn.disabled = false;

    });

});


// ==========================
// AOS Animation
// ==========================

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ==========================
// Typing Animation
// ==========================

new Typed(".typing", {

    strings: [

        "AI Full Stack Developer",

        "Frontend Developer",

        "React Developer",

        "Freelancer"

    ],

    typeSpeed: 80,

    backSpeed: 50,

    backDelay: 1500,

    loop: true

});


// ==========================
// Sticky Header
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    header.classList.toggle("sticky", window.scrollY > 50);

});


// ==========================
// Active Navigation
// ==========================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==========================
// Mobile Menu
// ==========================

const menuBtn = document.querySelector(".menu-btn");

const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

});