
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
