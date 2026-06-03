import { ANIMATION_THRESHOLD, SELECTORS } from "./constants.js";
import { qsa, qs, rafThrottle } from "./utils.js";

export function initRevealAnimations() {
  const elements = qsa(SELECTORS.reveal);

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: ANIMATION_THRESHOLD }
  );

  elements.forEach((element) => observer.observe(element));
}

export function initHeroParallax() {
  const hero = qs(SELECTORS.hero);

  if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const updateHero = () => {
    const step = Math.min(Math.floor(window.scrollY / 95), 3);
    hero.classList.toggle("parallax-step-1", step === 1);
    hero.classList.toggle("parallax-step-2", step === 2);
    hero.classList.toggle("parallax-step-3", step >= 3);
  };

  window.addEventListener("scroll", rafThrottle(updateHero), { passive: true });
  updateHero();
}
