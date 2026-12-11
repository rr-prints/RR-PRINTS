/* RR Prints — main.js
   1. Settings  2. Mobile menu  3. Header shadow  4. Product -> form
   5. WhatsApp enquiry form  6. Footer year */

// 1. Settings --------------------------------------------------------------
// WhatsApp number in international format: country code + number, no "+", spaces or dashes.
const WHATSAPP_NUMBER = "919019752533";

// 2. Mobile menu -----------------------------------------------------------
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

function setMenu(open) {
  navLinks.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("is-open")));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => { if (event.key === "Escape") setMenu(false); });

// 3. Header gets a thin line once the page scrolls --------------------------
const header = document.querySelector("#siteHeader");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 4. Clicking a product pre-selects it in the enquiry form ------------------
const productSelect = document.querySelector("#product");
document.querySelectorAll("[data-product]").forEach(card => {
  card.addEventListener("click", () => {
    const match = [...productSelect.options].find(option => option.text === card.dataset.product);
    if (match) productSelect.value = match.value;
  });
});

// 5. WhatsApp enquiry form --------------------------------------------------
const form = document.querySelector("#enquiryForm");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    "Hello RR Prints! I'd like to enquire about a print order.",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Product: ${data.get("product")}`,
    `Quantity: ${data.get("quantity") || "Not specified"}`,
    `Requirements: ${data.get("message")}`
  ].join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

// 6. Footer year -------------------------------------------------------------
document.querySelector("#year").textContent = new Date().getFullYear();


// 7. Subtle reveal-on-scroll motion (progressively enhanced; no content hidden without JS).
document.documentElement.classList.add("has-motion");
const revealTargets = document.querySelectorAll(
  ".hero-copy, .hero-visual, .section-head, .product, .about-img, .about-copy, .step, .cta-box, .contact-copy, .form"
);
revealTargets.forEach((el, index) => {
  el.classList.add("js-reveal");
  if (el.classList.contains("product") || el.classList.contains("step")) {
    el.style.transitionDelay = `${(index % 4) * 75}ms`;
  }
});
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("is-visible"));
}
