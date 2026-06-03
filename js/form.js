import { FORM_MESSAGE_TIMEOUT_MS, FORM_RATE_LIMIT_MS, SELECTORS } from "./constants.js";
import { qs, sanitizeInput, setSafeText } from "./utils.js";

let lastSubmissionAt = 0;
let messageTimerId = 0;

function setMessage(messageElement, message, isError = false) {
  window.clearTimeout(messageTimerId);
  messageElement.classList.toggle("is-error", isError);
  setSafeText(messageElement, message);

  messageTimerId = window.setTimeout(() => {
    setSafeText(messageElement, "");
    messageElement.classList.remove("is-error");
  }, FORM_MESSAGE_TIMEOUT_MS);
}

export function initContactForm() {
  const form = qs(SELECTORS.contactForm);
  const messageElement = qs(SELECTORS.formMessage);
  const honeypot = qs(SELECTORS.honeypot);

  if (!form || !messageElement || !honeypot) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (sanitizeInput(honeypot.value)) {
      form.reset();
      return;
    }

    const now = Date.now();
    if (now - lastSubmissionAt < FORM_RATE_LIMIT_MS) {
      setMessage(messageElement, "Aguarde alguns instantes antes de enviar novamente.", true);
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: sanitizeInput(formData.get("name")),
      email: sanitizeInput(formData.get("email")),
      phone: sanitizeInput(formData.get("phone")),
      message: sanitizeInput(formData.get("message"))
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.message) {
      setMessage(messageElement, "Preencha todos os campos antes de enviar.", true);
      return;
    }

    lastSubmissionAt = now;
    form.reset();
    setMessage(messageElement, "Mensagem registrada. Nossa equipe entrará em contato em breve.");
  });
}
