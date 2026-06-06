// Mobile hamburger menu toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Close menu when a link is clicked (mobile)
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// "Get Spotify free" button feedback
const ctaButton = document.querySelector(".btn-primary");
ctaButton.addEventListener("click", (e) => {
  e.preventDefault();
  alert("🎵 Welcome to Spotify! Sign up to start listening for free.");
});
