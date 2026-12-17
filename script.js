
<<<<<<< HEAD
// =====================================
// AIC RANGWE CDC HOMEPAGE JAVASCRIPT
// =====================================


// 1. WELCOME MESSAGE
console.log("Welcome to AIC Rangwe CDC Website!");


// 2. DISCOVER MORE BUTTON
const discoverButton = document.querySelector(".btn");

if (discoverButton) {
    discoverButton.addEventListener("click", function(event) {
        event.preventDefault();

        alert(
            "Welcome to AIC Rangwe CDC!\n\n" +
            "Releasing Children From Poverty In Jesus' Name.\n\n" +
            "Together we learn, grow and make a difference!"
        );
    });
}


// 3. HEADER SCROLL EFFECT
const header = document.querySelector(".header");

window.addEventListener("scroll", function() {
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }
});


// 4. UPDATE COPYRIGHT YEAR
const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 5. HOMEPAGE IMAGE CHECK
const homepageImage = document.querySelector(".hero-image img");

if (homepageImage) {
    homepageImage.addEventListener("error", function() {
        console.log("Please check your homepage image filename and folder.");
    });
}


// 6. LOGO IMAGE CHECK
const logoImage = document.querySelector(".logo img");

if (logoImage) {
    logoImage.addEventListener("error", function() {
        console.log("Please check your logo image filename and folder.");
    });
}
=======
<<<<<<< HEAD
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
=======
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    // Load the saved theme
    const savedTheme = localStorage.getItem("aicTheme");

<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".aic-navigation");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("active");
        });
    }

    // Copyright year
    const year = document.querySelector(".aic-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    console.log("AIC RANGWE website loaded successfully!");

});



/* CLOSE MENU WHEN LINK IS CLICKED */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";

    });

});


/* CLOSE MENU WITH ESCAPE KEY */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

=======
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light Mode";
>>>>>>> 3b5463695891b2affd69bcfc4ee1e041595cd250
    }

    // Button click
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const darkMode = document.body.classList.contains("dark-mode");

        themeToggle.textContent = darkMode
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

        localStorage.setItem("aicTheme", darkMode ? "dark" : "light");
    });
}
<<<<<<< HEAD


/* BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 350) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


/* BACK TO TOP CLICK */

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* AUTOMATIC COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


/* HEADER SHADOW ON SCROLL */

const header = document.getElementById("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.12)";

    } else {

        header.style.boxShadow = "0 3px 15px rgba(0,0,0,0.08)";

    }

});
// AIC RANGWE WEBSITE JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // Display a welcome message in the console
    console.log("Welcome to AIC RANGWE!");

    // Mobile navigation menu
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".aic-navigation");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("active");
        });
    }

    // Highlight the current navigation page
    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".aic-navigation a").forEach(function (link) {
>>>>>>> 4c2a6ceafda07dd3755448ef3713230bf0211e79
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

<<<<<<< HEAD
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
=======
    // Animate cards when they are clicked
    const cards = document.querySelectorAll(
        ".aic-program-card, .aic-activity-card, .aic-staff-card"
    );

    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            card.classList.toggle("selected");
        });
    });

    // Automatically update the copyright year
    const year = document.querySelector(".aic-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});

// AIC RANGWE WEBSITE JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".aic-navigation");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("active");
        });
    }

    // COPYRIGHT YEAR
    const year = document.querySelector(".aic-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // STAFF CARD INTERACTION
    const staffCards = document.querySelectorAll(".aic-staff-card");

    staffCards.forEach(function (card) {
        card.addEventListener("click", function () {
            card.classList.toggle("selected");
        });
    });

    console.log("AIC RANGWE website loaded successfully!");

});

/* END OF KE 271 RANGWE JAVASCRIPT */
=======
>>>>>>> 3b5463695891b2affd69bcfc4ee1e041595cd250
>>>>>>> 4c2a6ceafda07dd3755448ef3713230bf0211e79
>>>>>>> 0ceb08196edbd5bc08f054a256fb88ec7f52fd3e
