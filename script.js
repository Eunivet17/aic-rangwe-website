
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("show");
});

// CLOSE MENU AFTER CLICKING A LINK
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("show");
    });
});

// JOIN BUTTON
const joinButton = document.getElementById("joinButton");
const joinMessage = document.getElementById("joinMessage");

joinButton.addEventListener("click", function () {
    joinMessage.textContent =
        "Thank you for your interest! Contact the KidsCodeLab team to learn how to join.";
});

/* =====================================
   KIDSCODELAB CORNER
   INTERACTIVE JAVASCRIPT
===================================== */

// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("nav");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("show");
        });
    }

    // 2. ACTIVE NAVIGATION LINK
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    // 3. WELCOME MESSAGE
    const welcomeButton = document.querySelector("#welcomeBtn");

    if (welcomeButton) {
        welcomeButton.addEventListener("click", function () {
            alert("Welcome to KidsCodeLab Corner! Let's learn, create and explore technology!");
        });
    }

    // 4. LEARNING BUTTONS
    const learnButtons = document.querySelectorAll(".learn-btn");

    learnButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const topic = button.dataset.topic || "coding";

            alert("Great choice! You are ready to explore " + topic + "!");
        });
    });

    // 5. PROJECT BUTTONS
    const projectButtons = document.querySelectorAll(".project-btn");

    projectButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const project = button.dataset.project || "your project";

            alert("Let's explore " + project + "! Keep creating and learning.");
        });
    });

    // 6. ADVENTURE BUTTONS
    const adventureButtons = document.querySelectorAll(".adventure-btn");

    adventureButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const adventure = button.dataset.adventure || "this adventure";

            alert("Awesome! Get ready for " + adventure + "!");
        });
    });

    // 7. BACK TO TOP BUTTON
    const topButton = document.querySelector("#backToTop");

    if (topButton) {
        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // 8. FOOTER YEAR
    const yearElement = document.querySelector("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 9. CONTACT FORM
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Thank you for contacting KidsCodeLab Corner!");

            contactForm.reset();
        });
    }

    // 10. CARD ANIMATION
    const cards = document.querySelectorAll(
        ".card, .activity-card, .project-card, .learning-card"
    );

    cards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            card.style.cursor = "pointer";
        });
    });

    console.log("KidsCodeLab Corner JavaScript loaded successfully!");
});

// KIDSCODELAB CORNER JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {

            navbar.classList.toggle("show");

            const isOpen = navbar.classList.contains("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    }

    // CLOSE MENU WHEN A LINK IS CLICKED
    if (navbar) {

        const links = navbar.querySelectorAll("a");

        links.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("show");

                if (menuToggle) {
                    menuToggle.setAttribute("aria-expanded", "false");
                }

            });

        });

    }

    // ACTIVE NAVIGATION LINK
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".navbar a").forEach(function (link) {

        if (link.getAttribute("href") === currentPage) {

            link.classList.add("active");

        } else if (!link.getAttribute("href").startsWith("#")) {

            link.classList.remove("active");

        }

    });

    console.log("KidsCodeLab Corner is ready!");

});
<script>
/* =================================
   KIDSCODELAB CORNER
   JAVASCRIPT FUNCTIONALITY
================================= */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const isOpen = navbar.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}

// 2. AUTOMATIC COPYRIGHT YEAR

const yearElements = document.querySelectorAll(".year");

yearElements.forEach(function(element) {
    element.textContent = new Date().getFullYear();
});

// 3. CLOSE MOBILE MENU AFTER CLICKING A LINK

if (navbar) {

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navbar.classList.remove("show");

            if (menuToggle) {
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }

        });

    });

}

// 4. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// 5. ADVENTURE CARD INTERACTION

const adventureCards = document.querySelectorAll(".adventure-card");

adventureCards.forEach(function(card) {

    card.addEventListener("mouseenter", function() {
        card.style.cursor = "pointer";
    });

});

// 6. WELCOME MESSAGE IN CONSOLE

console.log("Welcome to KidsCodeLab Corner!");
console.log("Learn Today. Create Tomorrow!");
