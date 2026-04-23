// =====================
// SIMPLE FORM VALIDATION
// =====================

document.addEventListener("DOMContentLoaded", function () {
  // Add enter key support for forms
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("keypress", function (e) {
      if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
        // Auto-submit form on Enter key (except for textarea)
      }
    });
  });

  // Number input validation
  const quantityInputs = document.querySelectorAll('input[type="number"]');
  quantityInputs.forEach((input) => {
    input.addEventListener("change", function () {
      if (this.value < 1) {
        this.value = 1;
      }
      if (this.value > 999) {
        this.value = 999;
      }
    });
  });

  // Add smooth scroll
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // Log page activity (simple client-side logging)
  const currentPage = window.location.pathname;
  console.log(
    `[${getTimestamp()}] [PAGE_ACCESS] User accessed: ${currentPage}`,
  );
});

// =====================
// UTILITY FUNCTIONS
// =====================

function getTimestamp() {
  const now = new Date();
  return now.toLocaleString("id-ID");
}

// Simple form validation
function validateForm(formElement) {
  const inputs = formElement.querySelectorAll(
    "input[required], textarea[required], select[required]",
  );
  let isValid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.borderColor = "#e74c3c";
      isValid = false;
    } else {
      input.style.borderColor = "#ddd";
    }
  });

  return isValid;
}

// Format currency
function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

// Show notification (simple)
function showNotification(message, type = "info") {
  console.log(`[${getTimestamp()}] [${type.toUpperCase()}] ${message}`);
}

// Log user actions (for SOC simulation)
function logUserAction(action, details) {
  const logData = {
    timestamp: getTimestamp(),
    action: action,
    details: details,
    userAgent: navigator.userAgent,
    url: window.location.href,
  };

  console.log(
    `[${logData.timestamp}] [USER_ACTION] Action: ${action}, Details: ${details}`,
  );

  // Could be sent to server via fetch if needed
  // fetch('/api/log', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(logData)
  // });
}

// Product interaction logging
const buyButtons = document.querySelectorAll(".btn-buy");
buyButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const productCard = this.closest(".product-card");
    const productName = productCard.querySelector("h3").textContent;
    logUserAction("PRODUCT_SELECTED", `Product: ${productName}`);
  });
});

// Payment form logging
const paymentForm = document.querySelector('form[action="/payment"]');
if (paymentForm && paymentForm.method === "POST") {
  paymentForm.addEventListener("submit", function (e) {
    const name = document.querySelector('input[name="name"]')?.value || "N/A";
    const method =
      document.querySelector('select[name="paymentMethod"]')?.value || "N/A";
    logUserAction("PAYMENT_ATTEMPT", `Name: ${name}, Method: ${method}`);
  });
}

// Login form logging
const loginForm = document.querySelector('form[action="/login"]');
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    const username =
      document.querySelector('input[name="username"]')?.value || "N/A";
    logUserAction("LOGIN_ATTEMPT", `Username: ${username}`);
  });
}

// Register form logging
const registerForm = document.querySelector('form[action="/register"]');
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    const username =
      document.querySelector('input[name="username"]')?.value || "N/A";
    logUserAction("REGISTER_ATTEMPT", `Username: ${username}`);
  });
}

console.log(
  "PT SportZone Web Application - Security Operation Center Simulation",
);
console.log("Client-side logging initialized");
