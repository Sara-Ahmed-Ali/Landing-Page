document.addEventListener("DOMContentLoaded", function () {
    const navToggle = document.querySelector(".nav-toggle");
    const navs = document.querySelector(".navs");
    const navLinks = document.querySelectorAll(".navs ul li a");

    // Toggle the nav menu
    navToggle.addEventListener("click", function (e) {
        e.stopPropagation(); // Prevent the click event from bubbling up to the document
        navs.classList.toggle("nav-active");
        navToggle.classList.toggle("toggle-active");
    });

    // Hide the nav menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navs.classList.remove("nav-active");
            navToggle.classList.remove("toggle-active");
        });
    });

    // Hide the nav menu when clicking outside of it
    document.addEventListener("click", function (e) {
        if (!navs.contains(e.target) && !navToggle.contains(e.target)) {
            navs.classList.remove("nav-active");
            navToggle.classList.remove("toggle-active");
        }
    });

    // Button alert
    const btn = document.querySelector(".btn");
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        alert("coming soon!");
    });
});
