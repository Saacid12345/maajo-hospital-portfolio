// Dark / Light Mode Toggle
const toggle = document.getElementById("toggleMode");

if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");

    toggle.textContent =
      document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
}

// Contact Form Submission
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message sent successfully!");
    form.reset();
  });
}
// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});


