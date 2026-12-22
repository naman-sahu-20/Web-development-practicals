const greetBtn = document.getElementById("greetBtn");
const greetMessage = document.getElementById("greetMessage");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const yearSpan = document.getElementById("year");

yearSpan.textContent = new Date().getFullYear();

let greetingShown = false;

greetBtn.addEventListener("click", () => {
  greetingShown = !greetingShown;
  if (greetingShown) {
    greetMessage.textContent = "Thanks for visiting my portfolio! Scroll down to explore my projects.";
    greetBtn.textContent = "Hide Message";
  } else {
    greetMessage.textContent = "";
    greetBtn.textContent = "Say Hello";
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("contactName").value.trim();

  if (!name) {
    formFeedback.textContent = "Please enter your name before submitting.";
    return;
  }

  formFeedback.textContent = `Thank you, ${name}! Your message has been recorded (front-end demo only; no email is sent).`;
  contactForm.reset();
});