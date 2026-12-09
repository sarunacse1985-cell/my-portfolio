
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

const resumeBtn = document.getElementById("resumeBtn");
const resumeMenu = document.getElementById("resumeMenu");

if (resumeBtn && resumeMenu) {
    resumeBtn.addEventListener("click", function () {
        resumeMenu.classList.toggle("open");
    });
}
console.log("Portfolio website loaded successfully!");
