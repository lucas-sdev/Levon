// Mobile navigation toggle
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");

navToggle.addEventListener("click", () => {
  siteNav.classList.toggle("active");
});

// Close mobile menu when a link is clicked
const navLinks = siteNav.querySelectorAll("a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("active");
  });
});

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Handle contact form submission
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    contactForm.reset();
  });
}
