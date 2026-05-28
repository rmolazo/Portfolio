document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const navbarCollapse = document.getElementById("mainNavbar");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const currentYear = document.getElementById("currentYear");

  currentYear.textContent = new Date().getFullYear();

  // Keep the mobile menu tidy after choosing a section.
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const collapse = bootstrap.Collapse.getInstance(navbarCollapse);
      if (collapse) {
        collapse.hide();
      }
    });
  });

  const storedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = storedTheme || (prefersDark ? "dark" : "light");
  setTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  function setTheme(theme) {
    body.dataset.theme = theme;
    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.innerHTML = `<i class="bi ${isDark ? "bi-sun" : "bi-moon-stars"}" aria-hidden="true"></i>`;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => navObserver.observe(section));

  function setActiveLink(id) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  const skillsSection = document.querySelector(".skills-section");
  const progressBars = document.querySelectorAll(".progress-bar[data-progress]");
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          progressBars.forEach((bar) => {
            bar.style.width = `${bar.dataset.progress}%`;
          });
          skillsObserver.disconnect();
        }
      });
    },
    { threshold: 0.35 }
  );

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 520);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";

    const name = contactForm.elements.name;
    const email = contactForm.elements.email;
    const message = contactForm.elements.message;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    setFieldValidity(name, name.value.trim().length >= 2);
    setFieldValidity(email, isEmailValid);
    setFieldValidity(message, message.value.trim().length >= 10);

    if (!contactForm.checkValidity() || !isEmailValid || message.value.trim().length < 10) {
      contactForm.classList.add("was-validated");
      formStatus.textContent = "Please review the highlighted fields.";
      formStatus.style.color = "var(--accent-2)";
      return;
    }

    contactForm.classList.remove("was-validated");
    contactForm.reset();
    formStatus.textContent = "Thanks. Your message is ready to send.";
    formStatus.style.color = "var(--accent)";
  });

  function setFieldValidity(field, isValid) {
    field.setCustomValidity(isValid ? "" : "Invalid field");
  }
});
