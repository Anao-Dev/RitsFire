import { SCROLLED_CLASS_OFFSET, SELECTORS } from "./constants.js";
import { qsa, qs, rafThrottle } from "./utils.js";

export function initNavbar() {
  const header = qs(SELECTORS.header);
  const toggle = qs(SELECTORS.navToggle);
  const panel = qs(SELECTORS.navPanel);
  const links = qsa(SELECTORS.navLink);
  const sections = links
    .map((link) => qs(link.getAttribute("href")))
    .filter(Boolean);

  if (!header || !toggle || !panel) {
    return;
  }

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    panel.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  };

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    panel.classList.toggle("is-open", !isExpanded);
    document.body.classList.toggle("nav-open", !isExpanded);
  });

  links.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  const updateNavState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > SCROLLED_CLASS_OFFSET);

    const activeSection = sections
      .filter((section) => section.getBoundingClientRect().top <= 120)
      .at(-1);

    links.forEach((link) => {
      link.classList.toggle("is-active", activeSection && link.getAttribute("href") === `#${activeSection.id}`);
    });
  };

  window.addEventListener("scroll", rafThrottle(updateNavState), { passive: true });
  updateNavState();
}
