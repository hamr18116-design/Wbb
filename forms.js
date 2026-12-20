/* =========================================================
   forms.js - client-side validation for all three forms
   (register, join-club, contact). Any <form data-validate>
   gets validation automatically.
   Rules come from HTML attributes: required, minlength, and
   data-rule="email|phone|studentId".
   ========================================================= */

/* ---------- 1. Rules ---------- */
const PATTERNS = {
  email: { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email, for example name@example.com." },
  phone: { regex: /^(\+20|0)?1[0125]\d{8}$/, message: "Enter a valid Egyptian mobile number, for example 01012345678." },
  studentId: { regex: /^\d{7,10}$/, message: "Student ID must be 7 to 10 digits." }
};

// Returns an error message, or "" when the field is valid
function getError(field) {
  const value = field.type === "checkbox" ? "" : field.value.trim();
  const label = (field.labels[0]?.textContent || "This field").replace("*", "").trim();

  if (field.type === "checkbox") return field.required && !field.checked ? "You must tick this box to continue." : "";
  if (field.required && value === "") return field.tagName === "SELECT" ? `Please choose an option for "${label}".` : `${label} is required.`;
  if (value === "") return ""; // optional and empty: fine
  if (field.minLength > 0 && value.length < field.minLength) return `${label} must be at least ${field.minLength} characters.`;
  const rule = PATTERNS[field.dataset.rule];
  if (rule && !rule.regex.test(value)) return rule.message;
  return "";
}

/* ---------- 2. Show / clear feedback on one field ---------- */
function showFieldState(field) {
  const wrapper = field.closest(".field");
  const message = getError(field);
  wrapper.classList.toggle("invalid", message !== "");
  wrapper.classList.toggle("valid", message === "" && field.value !== "");
  wrapper.querySelector(".error").textContent = message;
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}

/* ---------- 3. Attach validation to a form ---------- */
function setupForm(form) {
  const fields = [...form.querySelectorAll("input, select, textarea")];

  // Validate each field when the user leaves it, and re-check while typing once it was invalid
  fields.forEach(f => {
    f.addEventListener("blur", () => showFieldState(f));
    f.addEventListener("input", () => { if (f.closest(".field").classList.contains("invalid")) showFieldState(f); });
    f.addEventListener("change", () => showFieldState(f));
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault(); // stop the page from reloading
    const results = fields.map(showFieldState);            // validate every field
    const firstBad = fields.find((f, i) => !results[i]);
    if (firstBad) { firstBad.focus(); return; }            // stop at the first error

    // All good: hide the form and show the success message
    const success = document.getElementById(form.dataset.success);
    const nameField = form.elements.fullName;
    const nameSpan = success.querySelector("[data-name]");
    if (nameSpan && nameField) nameSpan.textContent = nameField.value.trim();
    const eventSpan = success.querySelector("[data-event]");
    if (eventSpan && form.elements.eventId) eventSpan.textContent = form.elements.eventId.selectedOptions[0].text;
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
    // NOTE: in a real site the data would be sent to a server here (fetch/POST).
  });
}

/* ---------- 4. Register page: fill the event dropdown ---------- */
function setupEventSelect() {
  const select = document.getElementById("eventId");
  if (!select) return;
  select.innerHTML = `<option value="">Choose an event</option>` + EVENTS.map(e => `<option value="${e.id}">${e.title} (${formatDate(e.date)})</option>`).join("");
  const preselected = new URLSearchParams(location.search).get("id"); // from ?id=3
  if (preselected && EVENTS.some(e => e.id === Number(preselected))) select.value = preselected;
}

document.addEventListener("DOMContentLoaded", () => {
  setupEventSelect();
  document.querySelectorAll("form[data-validate]").forEach(setupForm);
});
