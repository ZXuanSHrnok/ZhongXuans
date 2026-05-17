(function () {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
    updateActiveNav();
  }

  function updateActiveNav() {
    const sections = ["services", "about", "works", "process", "contact"];
    let current = "";

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.offsetTop - 120;
      if (window.scrollY >= top) current = id;
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${current}`);
    });
  }

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const open = navList.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll(".hero .reveal").forEach((el) => {
    requestAnimationFrame(() => el.classList.add("is-visible"));
  });

  const revealEls = document.querySelectorAll(".reveal:not(.is-visible)");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formMessage.className = "form-message";
      formMessage.textContent = "";

      const name = contactForm.name.value.trim();
      const phone = contactForm.phone.value.trim();
      const service = contactForm.service.value;
      const message = contactForm.message.value.trim();

      if (!name || !phone || !message) {
        formMessage.classList.add("is-error");
        formMessage.textContent = "Please fill in your name, phone, and project details.";
        return;
      }

      const subject = encodeURIComponent(`[Website Inquiry] ${service} - ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nInquiry Type: ${service}\n\nProject Details:\n${message}`
      );
      const mailto = `mailto:VenOsman33@gmail.com?subject=${subject}&body=${body}`;

      window.location.href = mailto;
      formMessage.classList.add("is-success");
      formMessage.textContent = "Opening your email client — please confirm and send. If nothing opens, email us directly at VenOsman33@gmail.com";
    });
  }
})();
