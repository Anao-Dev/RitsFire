import { SELECTORS, WHATSAPP_ENTRANCE_DELAY_MS, WHATSAPP_URL } from "./constants.js";
import { qs } from "./utils.js";

export function initWhatsapp() {
  const button = qs(SELECTORS.whatsappButton);

  if (!button) {
    return;
  }

  window.setTimeout(() => {
    button.classList.add("is-visible");
  }, WHATSAPP_ENTRANCE_DELAY_MS);

  button.addEventListener("click", () => {
    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  });
}
