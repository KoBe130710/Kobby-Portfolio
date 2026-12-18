// 1. Show / Hide Shoutout Button (on index.html)
const shoutoutBtn = document.getElementById("shoutout-btn");
const shoutoutText = document.getElementById("shoutout-text");

if (shoutoutBtn && shoutoutText) {
  shoutoutBtn.addEventListener("click", function () {
    if (shoutoutText.style.display === "none") {
      shoutoutText.style.display = "block";
      shoutoutBtn.textContent = "Hide Shoutout";
    } else {
      shoutoutText.style.display = "none";
      shoutoutBtn.textContent = "Show Shoutout";
    }
  });
}

// 2. Contact Form Check (on contact.html)
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("form-status");

    if (name === "" || email === "" || message === "") {
      status.textContent = "Please fill in all fields.";
      status.style.color = "red";
    } else {
      status.textContent = "Thanks " + name + ", your message was sent!";
      status.style.color = "green";
      contactForm.reset();
    }
  });
}