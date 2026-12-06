
// ===========================
// Active Navigation
// ===========================

// Select all page sections and navigation links
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav .nav-links a");

// Update the active navigation link based on the current scroll position
function updateActiveNav() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  // Add the active class to the link matching the current section
  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
}

// Update active navigation while scrolling and when the page loads
window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);


// ===========================
// Scroll Reveal Animation
// ===========================

// Select sections that should appear with a reveal animation
const revealElements = document.querySelectorAll(
  ".about, .menu, .testimonials, .contact"
);

// Create an Intersection Observer to detect when elements enter the viewport
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Reveal the element when it enters the viewport
        entry.target.classList.add("show");
      } else {
        // Hide the element when it leaves the viewport
        entry.target.classList.remove("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

// Add the initial animation class and observe each selected section
revealElements.forEach((element) => {
  element.classList.add("fade-in");
  revealObserver.observe(element);
});


// ===========================
// Back to Top Button
// ===========================

// Select the back-to-top button
const scrollBtn = document.getElementById("scrollTopBtn");

// Show or hide the button depending on the scroll position
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollBtn.classList.add("visible");
  } else {
    scrollBtn.classList.remove("visible");
  }
});

// Scroll smoothly to the top when the button is clicked
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});


// ===========================
// Mobile Navigation Menu
// ===========================

// Select the hamburger button, navigation menu and its links
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.querySelector(".nav-links");
const mobileNavLinks = document.querySelectorAll(".nav-links a");

// Close the mobile menu and reset its accessibility attributes
function closeMobileMenu() {
  mobileNav.classList.remove("active");
  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

// Toggle the mobile navigation menu when the hamburger button is clicked
menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("active");

  // Change the icon depending on whether the menu is open or closed
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';

  // Update accessibility attributes to reflect the menu state
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

// Close the mobile menu after a navigation link is selected
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});


// ===========================
// Dark Mode Toggle
// ===========================

// Select the theme toggle button and its icon container
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");

// Apply the saved theme to the body
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
} else {
  document.body.classList.remove("dark-mode");
}

// Update the theme icon and accessibility attributes
function updateThemeButton() {
  const isDarkMode = document.body.classList.contains("dark-mode");

  // Display the appropriate icon for the current theme
  themeIcon.innerHTML = isDarkMode
    ? '<i class="fa-solid fa-moon"></i>'
    : '<i class="fa-solid fa-sun"></i>';

  // Update accessibility information for the theme button
  themeToggle.setAttribute("aria-pressed", isDarkMode);

  themeToggle.setAttribute(
    "aria-label",
    isDarkMode ? "Switch to light mode" : "Switch to dark mode"
  );
}

// Display the correct theme icon when the page loads
updateThemeButton();

// Toggle between light mode and dark mode
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDarkMode = document.body.classList.contains("dark-mode");

  // Save the selected theme in localStorage
  localStorage.setItem(
    "theme",
    isDarkMode ? "dark" : "light"
  );

  // Update the theme button appearance
  updateThemeButton();
});


// ===========================
// Contact Form Validation
// ===========================

// Select the contact form and its input fields
const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Select the element used to display form submission feedback
const formMessage = document.getElementById("formMessage");

// Display an error message below an invalid input field
function showError(input, message) {
  input.classList.add("invalid");

  const error = document.createElement("p");
  error.className = "form-error";
  error.textContent = message;

  input.insertAdjacentElement("afterend", error);
}

// Remove previous validation errors and messages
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

// Handle contact form submission
contactForm.addEventListener("submit", (event) => {
  // Prevent the browser from submitting and refreshing the page
  event.preventDefault();

  // Clear errors from any previous submission
  clearErrors();

  let isValid = true;

  // Get input values and remove unnecessary spaces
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

  // Stop form submission if any validation fails
  if (!isValid) {
    return;
  }

  // Display a success message when all fields are valid
  formMessage.textContent = "Your message has been validated successfully!";
  formMessage.className = "success";

  // Reset the form fields after successful validation
  contactForm.reset();

  // Remove the success message automatically after 5 seconds
  setTimeout(() => {
    formMessage.textContent = "";
    formMessage.className = "";
  }, 5000);
});

// ===========================
// Page Loading Animation
// ===========================

// Select the page loading overlay
const pageLoader = document.getElementById("pageLoader");

// Hide the loading overlay once the page has completely loaded
window.addEventListener("load", () => {
  pageLoader.classList.add("hidden");
});
