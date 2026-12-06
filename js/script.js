/* ===========================
   Active Navigation
=========================== */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav .nav-links a");

function updateActiveNav() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);

/* ===========================
   Scroll Reveal Animation
=========================== */

const revealElements = document.querySelectorAll(
  ".about, .menu, .testimonials, .contact"
);

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  element.classList.add("fade-in");
  revealObserver.observe(element);
});

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollBtn.classList.add("visible");
  } else {
    scrollBtn.classList.remove("visible");
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("active");

  menuToggle.innerHTML = mobileNav.classList.contains("active")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});


// ===========================
// Dark Mode Toggle
// ===========================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");

// Restore saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
} else {
  document.body.classList.remove("dark-mode");
}

// Update theme button
function updateThemeButton() {
  const isDarkMode = document.body.classList.contains("dark-mode");

  themeIcon.innerHTML = isDarkMode
    ? '<i class="fa-solid fa-moon"></i>'
    : '<i class="fa-solid fa-sun"></i>';

  themeToggle.setAttribute("aria-pressed", isDarkMode);

  themeToggle.setAttribute(
    "aria-label",
    isDarkMode ? "Switch to light mode" : "Switch to dark mode"
  );
}

// Set correct icon on page load
updateThemeButton();

// Toggle theme
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDarkMode = document.body.classList.contains("dark-mode");

  localStorage.setItem(
    "theme",
    isDarkMode ? "dark" : "light"
  );

  updateThemeButton();
});

// ===========================
// Contact Form Validation
// ===========================

const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const formMessage = document.getElementById("formMessage");

// Display error message
function showError(input, message) {
  input.classList.add("invalid");

  const error = document.createElement("p");
  error.className = "form-error";
  error.textContent = message;

  input.insertAdjacentElement("afterend", error);
}

// Clear previous errors
function clearErrors() {
  document.querySelectorAll(".form-error").forEach((error) => {
    error.remove();
  });

  document.querySelectorAll(".invalid").forEach((input) => {
    input.classList.remove("invalid");
  });

  formMessage.textContent = "";
  formMessage.className = "";
}

// Form submission
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  clearErrors();

  let isValid = true;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Name validation
  if (name === "") {
    showError(nameInput, "Please enter your name.");
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showError(emailInput, "Please enter your email.");
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showError(emailInput, "Please enter a valid email address.");
    isValid = false;
  }

  // Message validation
  if (message === "") {
    showError(messageInput, "Please enter your message.");
    isValid = false;
  }

  // Stop if validation fails
  if (!isValid) {
    return;
  }

  // Successful validation
  formMessage.textContent = "Your message has been validated successfully!";
  formMessage.className = "success";

  contactForm.reset();
});

// ===========================
// Page Loading Animation
// ===========================

const pageLoader = document.getElementById("pageLoader");

window.addEventListener("load", () => {
  pageLoader.classList.add("hidden");
});
