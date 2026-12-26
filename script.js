// Dark and Light Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("portfolio-theme", "light");
        themeBtn.textContent = "☾";
    } else {
        localStorage.setItem("portfolio-theme", "dark");
        themeBtn.textContent = "☼";
    }
});

// Load saved theme
if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☾";
}

// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("show");
});

// Close menu after clicking a link
document.querySelectorAll("#navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("show");
    });
});

// Current year
document.getElementById("year").textContent =
    new Date().getFullYear();
    const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
