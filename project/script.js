// Mobile navigation toggle
var navToggle = document.getElementById("nav-toggle");
var siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", function () {
    var isOpen = siteNav.classList.toggle("active");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close mobile menu when a link is clicked
  var navLinks = siteNav.querySelectorAll("a");
  for (var i = 0; i < navLinks.length; i += 1) {
    navLinks[i].addEventListener("click", function () {
      siteNav.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  }
}

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Handle contact form submission
var contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    contactForm.reset();
  });
}
