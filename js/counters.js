import { ANIMATION_THRESHOLD, COUNTER_DURATION_MS, SELECTORS } from "./constants.js";
import { qsa } from "./utils.js";

function animateCounter(element) {
  const target = Number(element.dataset.target ?? 0);
  const suffix = element.dataset.suffix ?? "";
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / COUNTER_DURATION_MS, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(target * eased)}${suffix}`;

    if (progress < 1) {
      window.requestAnimationFrame(tick);
    }
  };

  window.requestAnimationFrame(tick);
}

export function initCounters() {
  const counters = qsa(SELECTORS.statNumber);

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: ANIMATION_THRESHOLD }
  );

  counters.forEach((counter) => observer.observe(counter));
}
