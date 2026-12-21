
const config = window.GYM_CONFIG || {};

// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));

  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// CONTACT INFORMATION

document.querySelectorAll("[data-phone-link]").forEach(link => {
  link.textContent = config.phoneDisplay || "Add your phone number";

  link.href = `tel:${(config.phoneDisplay || "").replace(/[^\d+]/g, "")}`;
});

document.querySelectorAll("[data-address]").forEach(element => {
  element.textContent = config.address || "Add your gym address";
});

// WHATSAPP CONFIGURATION

const waNumber = String(
  config.whatsappNumber || ""
).replace(/\D/g, "");

const waBase = `https://wa.me/${waNumber}`;

// FLOATING WHATSAPP BUTTON

document.querySelectorAll("[data-wa-link]").forEach(link => {
  link.href = waNumber
    ? `${waBase}?text=${encodeURIComponent(
        "Hi! I'd like to know more about your gym."
      )}`
    : "#contact";
});

// ENQUIRY FORM

const form = document.getElementById("enquiryForm");

const status = document.getElementById("formStatus");

form?.addEventListener("submit", event => {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  if (!/^\d{10,15}$/.test(waNumber)) {
    status.textContent =
      "Please configure a valid WhatsApp number in js/config.js.";

    status.style.color = "#ff8a5f";

    return;
  }

  const data = new FormData(form);

  const name = data.get("name");
  const phone = data.get("phone");
  const goal = data.get("goal");
  const message = data.get("message");

  const whatsappMessage = `
Hello IRONFORGE FITNESS!

I'd like to enquire about a free gym session.

Name: ${name}

Phone: ${phone}

Main fitness goal: ${goal}

Additional message: ${message || "Not provided"}

Please contact me. Thank you!
`;

  status.textContent =
    "Opening WhatsApp. Please review your enquiry and press Send.";

  const whatsappURL =
    `${waBase}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(
    whatsappURL,
    "_blank",
    "noopener,noreferrer"
  );
});

// SCROLL REVEAL ANIMATIONS

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();
