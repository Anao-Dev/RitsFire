export const qs = (selector, scope = document) => scope.querySelector(selector);
export const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

export function sanitizeInput(value) {
  const withoutTags = String(value ?? "").replace(/<[^>]*>/g, "");
  const entityMap = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return withoutTags.replace(/[&<>"']/g, (character) => entityMap[character]).trim();
}

export function setSafeText(element, value) {
  if (!element) {
    return;
  }

  element.textContent = sanitizeInput(value);
}

export function rafThrottle(callback) {
  let ticking = false;

  return (...args) => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(() => {
      callback(...args);
      ticking = false;
    });
  };
}
