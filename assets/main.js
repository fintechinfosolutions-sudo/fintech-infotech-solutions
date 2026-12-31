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
      const a = document.createElement("a");
      a.href = `mailto:${emailTarget}`;
      a.textContent = emailTarget;
      el.replaceChildren(a);
    }
  });

  const form = document.getElementById("contactForm");
  if (form) {
    const interest = document.getElementById("interest");
    const status = document.getElementById("formStatus");
    const params = new URLSearchParams(window.location.search);

    if (params.get("interest") === "ecommerce" && interest) {
      interest.value = "E-Commerce Platform / Product Demo";
    }

    if (params.get("success") === "true" && status) {
      status.textContent = "Thank you! Your enquiry has been submitted successfully. We'll get back to you soon.";
      status.classList.remove("error");
      form.reset();
    }

    form.addEventListener("submit", event => {
      if (!form.reportValidity()) {
        event.preventDefault();
        if (status) {
          status.textContent = "Please complete all required fields with valid information.";
          status.classList.add("error");
        }
        return;
      }

      // Allow the browser to submit the form normally to Netlify Forms.
      // Netlify processes the submission after the site has been deployed.
      if (status) {
        status.classList.remove("error");
        status.textContent = "Sending your enquiry securely...";
      }
    });
  }
});
