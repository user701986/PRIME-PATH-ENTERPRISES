document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelectorAll(".nav-links a");

  if (menuToggle && header) {
    menuToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const phoneDigits = phone.replace(/\D/g, "");

      if (!fullName || phoneDigits.length < 10 || !emailValid || !message) {
        formStatus.className = "form-status error";
        formStatus.textContent =
          "Please fill in your name, a valid 10-digit phone number, email address, and message.";
        return;
      }

      formStatus.className = "form-status success";
      formStatus.textContent =
        "Thank you, " +
        fullName +
        ". Your inquiry has been noted. You can also reach us directly at 8933012571 or shubhamtiwari8933@gmail.com.";
      contactForm.reset();
    });
  }
});
