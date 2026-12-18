/**
 * Portfolio Interactive Script — Durgadevi M
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initSmoothScrolling();
  initTypingEffect();
  initScrollReveal();
  initScrollSpyAndBackToTop();
  initProjectFilter();
  initContactForm();
  initPlaceholderNotifications();
  setCurrentYear();
});

/* ==========================================================================
   1. Dark / Light Theme Toggle
   ========================================================================== */
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  const storageKey = "durgadevi-portfolio-theme";

  const applyTheme = (theme) => {
    const isLight = theme === "light";
    htmlEl.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark mode" : "Switch to light mode"
    );
  };

  // Load saved preference or fall back to dark theme
  let savedTheme = "dark";
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") {
      savedTheme = stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(nextTheme);

    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Ignore storage access errors
    }
  });
}

/* ==========================================================================
   2. Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (!menuToggle || !navMenu) return;

  const navLinks = navMenu.querySelectorAll(".nav-link");

  const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  };

  menuToggle.addEventListener("click", () => {
    const isCurrentlyOpen = navMenu.classList.contains("open");
    setMenuOpen(!isCurrentlyOpen);
  });

  // Close menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Close menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // Close menu when clicking outside the header
  document.addEventListener("click", (event) => {
    const header = document.getElementById("siteHeader");
    if (header && !header.contains(event.target) && navMenu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/* ==========================================================================
   3. Smooth Scrolling for Internal Section Links
   ========================================================================== */
function initSmoothScrolling() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach((link) => {
    // Skip placeholder action links handled separately
    if (link.hasAttribute("data-placeholder-link") || link.hasAttribute("data-placeholder-action")) {
      return;
    }

    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();
      targetSection.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
    });
  });
}

/* ==========================================================================
   4. Typing Animation for Professional Roles
   ========================================================================== */
function initTypingEffect() {
  const typingElement = document.getElementById("typingText");
  if (!typingElement) return;

  const roles = [
    "Aspiring Java Developer",
    "Software Developer",
    "Problem Solver"
  ];

  // Respect user's reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingElement.textContent = roles.join(" | ");
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  const typeSpeed = 75;
  const deleteSpeed = 42;
  const pauseAfterType = 1700;
  const pauseAfterDelete = 350;

  const tick = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingElement.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      typingElement.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      delay = pauseAfterType;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = pauseAfterDelete;
    }

    window.setTimeout(tick, delay);
  };

  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, pauseAfterType);
}

/* ==========================================================================
   5. Scroll Reveal Animations (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const delay = Number(entry.target.getAttribute("data-delay") || 0);
        if (delay > 0) {
          entry.target.style.transitionDelay = `${delay}ms`;
        }
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. Active Navigation Highlighting & Back-to-Top Button
   ========================================================================== */
function initScrollSpyAndBackToTop() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const header = document.getElementById("siteHeader");
  const backToTopBtn = document.getElementById("backToTop");

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 120;

    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 16);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", window.scrollY > 420);
    }

    let currentSectionId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentSectionId}`);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }
}

/* ==========================================================================
   7. Project Filtering by Technology / Category
   ========================================================================== */
function initProjectFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.getAttribute("data-filter") || "all";

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category") || "";
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        card.classList.toggle("is-hidden", !shouldShow);

        if (shouldShow) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* ==========================================================================
   8. Contact Form Validation (Honest Client-Side Validation Only)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).")
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (val) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return emailPattern.test(val.trim()) ? "" : "Please enter a valid email address.";
      }
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters).")
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: (val) => (val.trim().length >= 10 ? "" : "Please write a message (at least 10 characters).")
    }
  };

  const formStatus = document.getElementById("formStatus");

  const validateField = (key) => {
    const field = fields[key];
    if (!field || !field.input || !field.error) return true;

    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("invalid", Boolean(message));
    return !message;
  };

  // Validate individual fields on blur and clear errors while typing
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;

    field.input.addEventListener("blur", () => validateField(key));
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("invalid")) {
        validateField(key);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const allValid = Object.keys(fields).map(validateField).every(Boolean);

    if (!formStatus) return;
    formStatus.className = "form-status show";

    if (!allValid) {
      formStatus.classList.add("error");
      formStatus.textContent = "Please fix the highlighted fields before submitting.";
      return;
    }

    const senderName = fields.name.input.value.trim();
    formStatus.classList.add("success");
    formStatus.textContent =
      `Thank you, ${senderName}! Your message passed client-side validation. ` +
      "Note: This static portfolio does not have a backend email service configured yet—please connect via LinkedIn or replace the email placeholder to enable direct sending.";

    form.reset();
    Object.keys(fields).forEach((key) => {
      if (fields[key].input) fields[key].input.classList.remove("invalid");
      if (fields[key].error) fields[key].error.textContent = "";
    });
  });
}

/* ==========================================================================
   9. Placeholder Link Feedback (Resume & Project URLs)
   ========================================================================== */
function initPlaceholderNotifications() {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;

  let toastTimer = null;

  const showToast = (message) => {
    toast.textContent = message;
    toast.hidden = false;

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }

    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  };

  const resumeBtn = document.getElementById("downloadResumeBtn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Resume placeholder: Place your PDF file in the project folder and update this link's href in index.html.");
    });
  }

  const placeholderLinks = document.querySelectorAll("[data-placeholder-link]");
  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.getAttribute("data-placeholder-link") || "Project link";
      showToast(`${label} is a placeholder. Replace its href in index.html with your live URL.`);
    });
  });
}

/* ==========================================================================
   10. Footer Year Helper
   ========================================================================== */
function setCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
