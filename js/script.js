const languageBtn = document.getElementById("languageBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

let currentLanguage = "fa";

// Language switch
languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "fa" ? "en" : "fa";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";

  document.body.classList.toggle("en", currentLanguage === "en");

  document.querySelectorAll("[data-fa][data-en]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageBtn.textContent = currentLanguage === "fa" ? "EN" : "FA";
  menuBtn.setAttribute(
    "aria-label",
    currentLanguage === "fa" ? "منو" : "Menu"
  );
});

// Mobile menu
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

// 3D mouse movement
const supportsFinePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (supportsFinePointer) {
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-5px)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
}

// Reveal elements when scrolling
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".section-heading, .skill-card, .project-card, .timeline-item, .about-card, .contact-card"
).forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});

// Current year
const footerText = document.querySelector("footer p");
footerText.textContent = footerText.textContent.replace(
  "2026",
  new Date().getFullYear()
);
