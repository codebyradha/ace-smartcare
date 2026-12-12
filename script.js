const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.textContent = opened ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();
const dateInput = document.getElementById("visitDate");
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];

document.getElementById("appointmentForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const result = document.getElementById("formResult");
  if (!form.reportValidity()) return;
  const name = document.getElementById("fullName").value.trim();
  result.textContent = `Thank you, ${name}. This demo enquiry has been checked locally only. Nothing was sent or saved, and no appointment is confirmed. Please call +91 95385 09994 for a real appointment.`;
  form.reset();
  dateInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split("T")[0];
});

const accessPanel = document.getElementById("accessPanel");
document.getElementById("accessToggle").addEventListener("click", () => accessPanel.hidden = !accessPanel.hidden);
document.getElementById("closeAccess").addEventListener("click", () => accessPanel.hidden = true);
let fontScale = 1;
function setFontScale(value) {
  fontScale = Math.max(.9, Math.min(1.2, value));
  document.documentElement.style.setProperty("--font-scale", fontScale);
}
document.getElementById("fontDown").addEventListener("click", () => setFontScale(fontScale - .05));
document.getElementById("fontUp").addEventListener("click", () => setFontScale(fontScale + .05));
document.getElementById("fontReset").addEventListener("click", () => { setFontScale(1); document.body.classList.remove("high-contrast"); });
document.getElementById("contrastToggle").addEventListener("click", () => document.body.classList.toggle("high-contrast"));

const chatBox = document.getElementById("chatBox");
document.getElementById("chatLaunch").addEventListener("click", () => chatBox.hidden = !chatBox.hidden);
document.getElementById("chatClose").addEventListener("click", () => chatBox.hidden = true);
const answers = {
  contact: "You can call Arjun ACE Hospital at +91 95385 09994. The number is also available in the Contact section.",
  appointment: "Use the Appointment Enquiry section for a local demo form, or call +91 95385 09994 to ask the hospital about a real appointment. The demo form does not send or save data.",
  location: "The address supplied in the hackathon problem statement is Near PWC Apartment, Masandra, Doddaballapura Main Road. Please call to confirm directions before travelling.",
  services: "Open the Services section to see editable placeholders. Please contact the hospital to confirm currently available services."
};
document.querySelectorAll(".chat-questions button").forEach(button => {
  button.addEventListener("click", () => {
    const body = document.getElementById("chatBody");
    const question = button.textContent;
    const user = document.createElement("div");
    user.className = "user-message";
    user.textContent = question;
    const reply = document.createElement("div");
    reply.className = "bot-message";
    reply.textContent = answers[button.dataset.question];
    body.append(user, reply);
    body.scrollTop = body.scrollHeight;
  });
});
