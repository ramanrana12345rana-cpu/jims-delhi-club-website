// Mobile navigation menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after selecting a link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            menuToggle.textContent = "☰";
        });
    });
}

// Contact form validation
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (contactForm && feedback) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        try {
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            feedback.className = "form-feedback";

            if (!name || !email || !message) {
                throw new Error("Please fill in all fields.");
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                throw new Error("Please enter a valid email address.");
            }

            feedback.textContent =
                "Your details look valid! This demo form does not send messages yet.";
            feedback.classList.add("success");

            contactForm.reset();

        } catch (error) {
            feedback.textContent = error.message;
            feedback.classList.add("error");
        }
    });
}

// Broken image fallback
document.querySelectorAll(".safe-image").forEach(function (img) {
    img.addEventListener("error", function () {
        img.alt = "Image could not be loaded";
        img.style.display = "none";
    });
});

// Automatically update footer year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
