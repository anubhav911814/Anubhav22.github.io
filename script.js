
// Anubhav's 3D portfolio interactions
// WhatsApp connected
const WHATSAPP_NUMBER = "919118147249";
const EMAIL_ADDRESS = "anubhavmishra2662@gmail.com";

const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuButton.addEventListener("click", () => {
  const opened = navMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.setAttribute("aria-label", opened ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("email-link");
document.getElementById("email-text").textContent = EMAIL_ADDRESS;
emailLink.href = `mailto:${EMAIL_ADDRESS}`;

const heroVisual = document.getElementById("hero-visual");

if (window.matchMedia("(pointer:fine)").matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroVisual.style.setProperty("--tilt-x", `${-y * 5}deg`);
    heroVisual.style.setProperty("--tilt-y", `${x * 6}deg`);
    heroVisual.style.transform = `rotateX(${-y * 2}deg) rotateY(${x * 2}deg)`;
  });

  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.transform = "";
  });
}

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("visitor-name").value.trim();
  const email = document.getElementById("visitor-email").value.trim();
  const message = document.getElementById("visitor-message").value.trim();

  const text = `Hello Anubhav!\n\n${message}\n\nName: ${name}\nEmail: ${email}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  document.getElementById("form-help").textContent =
    "WhatsApp opened with your message. Please review it and press Send.";
});
