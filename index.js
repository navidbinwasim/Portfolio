// ===== Typing Effect =====
const words = ["Web Developer", "Frontend Designer", "Freelancer"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
    currentWord = words[i];

    if (!isDeleting) { // Typing
        document.getElementById("typing").textContent = currentWord.substring(0, j++);
        if (j > currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000); // Pause before deleting
            return;
        }
    } else { // Deleting
        document.getElementById("typing").textContent = currentWord.substring(0, j--);
        if (j < 0) {
            isDeleting = false;
            i = (i + 1) % words.length; // Move to next word
        }
    }

    setTimeout(typeEffect, 100);
}

// Start typing effect
typeEffect();



// ===== Fade-in Sections on Scroll =====
const faders = document.querySelectorAll('.fade-in');

const appearOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.3 });

faders.forEach(fader => appearOnScroll.observe(fader));



// ===== Contact Form Submission =====
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully!");
    this.reset();
});
