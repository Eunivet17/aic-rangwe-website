
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    // Load the saved theme
    const savedTheme = localStorage.getItem("aicTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light Mode";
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
