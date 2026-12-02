(function () {
  "use strict";

  var WHATSAPP_NUMBER = "27658649186";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Appointment form -> WhatsApp message
  var form = document.getElementById("contact-form");
  if (form) {
    var error = form.querySelector(".form__error");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.fullname.value.trim();
      var phone = form.elements.phone.value.trim();
      if (!name || !phone) {
        error.hidden = false;
        (name ? form.elements.phone : form.elements.fullname).focus();
        return;
      }
      error.hidden = true;
      var lines = [
        "Hello Dr Kgoete, I would like to request an appointment.",
        "Name: " + name,
        "Phone: " + phone,
        "Service: " + form.elements.service.value
      ];
      var msg = form.elements.message.value.trim();
      if (msg) lines.push("Message: " + msg);
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  // Reveal-on-scroll animation
  var targets = document.querySelectorAll(".service, .drip, .about__card, .about__copy, .split__media, .split__copy, .quick__item");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }
})();
