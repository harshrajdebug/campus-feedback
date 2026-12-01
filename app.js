// Campus Feedback - client-side validation and safe output handling
"use strict";

const NAME_MAX = 50;
const FEEDBACK_MIN = 10;
const FEEDBACK_MAX = 500;
// Reasonable email format: something@domain.tld
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

const form = document.getElementById("feedbackForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const feedbackInput = document.getElementById("feedback");
const messageBox = document.getElementById("message");
const list = document.getElementById("feedbackList");
const submittedSection = document.getElementById("submitted");
const counter = document.getElementById("count");

feedbackInput.addEventListener("input", () => {
  counter.textContent = feedbackInput.value.length;
});

// 1. INPUT VALIDATION
function validate(name, email, feedback) {
  const errors = [];
  if (!name || !email || !feedback) {
    errors.push("All fields are required.");
  }
  if (name && name.length > NAME_MAX) {
    errors.push(`Name must be at most ${NAME_MAX} characters.`);
  }
  if (email && !EMAIL_PATTERN.test(email)) {
    errors.push("Please enter a valid email address (e.g. name@example.com).");
  }
  if (feedback && (feedback.length < FEEDBACK_MIN || feedback.length > FEEDBACK_MAX)) {
    errors.push(`Feedback must be between ${FEEDBACK_MIN} and ${FEEDBACK_MAX} characters.`);
  }
  return errors;
}

// 2. SAFE MESSAGE DISPLAY (textContent only, never innerHTML)
function showMessage(lines, type) {
  messageBox.className = "message " + type;
  messageBox.replaceChildren();
  lines.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    messageBox.appendChild(p);
  });
}

// 3. SAFE OUTPUT RENDERING - user input is inserted as plain text,
//    so "<script>..." is shown literally and never executed.
function renderFeedback(name, feedback) {
  const li = document.createElement("li");
  const who = document.createElement("strong");
  who.textContent = name + ": ";
  const text = document.createElement("span");
  text.textContent = feedback;
  li.append(who, text);
  list.prepend(li);
  submittedSection.hidden = false;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const feedback = feedbackInput.value.trim();

  const errors = validate(name, email, feedback);
  if (errors.length > 0) {
    showMessage(errors, "error");
    return;
  }

  renderFeedback(name, feedback);
  showMessage([`Thank you, ${name}! Your feedback has been submitted successfully.`], "success");
  form.reset();
  counter.textContent = "0";
});
