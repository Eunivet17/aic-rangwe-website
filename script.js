
/* =====================================
   KE 271 RANGWE - JAVASCRIPT
===================================== */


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

    }

});


/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("active");

    });

}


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
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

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
