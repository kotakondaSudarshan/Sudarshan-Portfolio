// Animated professional titles
const roles = [
  "Data Analyst",
  "Data Scientist",
  "Python Developer",
  "AI/ML Engineer"
];

const roleElement = document.getElementById("roleRotator");
let roleIndex = 0;

function rotateRole() {
  if (!roleElement) return;
  roleElement.classList.add("swap");
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.textContent = roles[roleIndex];
    roleElement.classList.remove("swap");
  }, 220);
}
setInterval(rotateRole, 2300);

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Reading progress indicator
const progressBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
}, { passive: true });

// Footer year
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Email-based contact form.
// This opens the visitor's configured email app; it does not silently send email.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const portfolioEmail = "ksudarshan200429@gmail.com";

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const senderEmail = String(formData.get("email")).trim();
    const subject = String(formData.get("subject")).trim();
    const message = String(formData.get("message")).trim();

    const emailSubject = encodeURIComponent(`Portfolio enquiry: ${subject}`);
    const emailBody = encodeURIComponent(
      `Hello Sudarshan,\n\n${message}\n\nRegards,\n${name}\n${senderEmail}`
    );

    if (formNote) {
      formNote.textContent = "Opening your email application. Please review and send the prepared message.";
    }

    window.location.href = `mailto:${portfolioEmail}?subject=${emailSubject}&body=${emailBody}`;
  });
}
