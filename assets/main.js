document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
      document.body.classList.toggle("nav-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
      document.body.classList.remove("nav-open");
    }));
  }

  const emailTarget = window.SITE_CONFIG && window.SITE_CONFIG.contactEmail;
  document.querySelectorAll("[data-contact-email]").forEach(el => {
    if (emailTarget) {
      el.textContent = emailTarget;
      el.innerHTML = "";
      const a = document.createElement("a");
      a.href = `mailto:${emailTarget}`;
      a.textContent = emailTarget;
      el.appendChild(a);
    }
  });

  const form = document.getElementById("contactForm");
  if (form) {
    const interest = document.getElementById("interest");
    const params = new URLSearchParams(window.location.search);
    if (params.get("interest") === "ecommerce") interest.value = "E-Commerce Platform / Product Demo";

    form.addEventListener("submit", event => {
      event.preventDefault();
      const status = document.getElementById("formStatus");
      if (!form.reportValidity()) {
        status.textContent = "Please complete all required fields with valid information.";
        status.classList.add("error");
        return;
      }
      if (!emailTarget) {
        status.textContent = "The enquiry form is ready, but the recipient email is not configured. Add your business email in assets/config.js, then try again.";
        status.classList.add("error");
        return;
      }
      const data = new FormData(form);
      const subject = encodeURIComponent(`Website enquiry: ${data.get("interest")}`);
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company") || "Not provided"}\nPhone: ${data.get("phone") || "Not provided"}\nInterest: ${data.get("interest")}\n\nMessage:\n${data.get("message")}`
      );
      status.classList.remove("error");
      status.textContent = "Opening your email application with the enquiry details...";
      window.location.href = `mailto:${emailTarget}?subject=${subject}&body=${body}`;
    });
  }
});