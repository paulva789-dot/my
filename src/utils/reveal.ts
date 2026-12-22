/**
 * Scroll reveal.
 *
 * Elements are only hidden once this runs, so if JavaScript never executes
 * — or the reader asked for reduced motion — everything stays visible.
 * Nothing here is required to read the page.
 */

const TARGETS = [
  "[data-reveal]",
  ".page > h2",
  ".page > section > h2",
  ".availability h2",
  ".home-section-heading",
  ".home-grid",
  ".skills-grid",
  ".services-grid",
  ".projects-grid",
  ".blog-grid",
  ".achievement-grid",
  ".timeline-card",
  ".stat-card",
  ".contact-hero-copy",
  ".contact-hero-card",
  ".contact-panel",
].join(",");

let observer: IntersectionObserver | null = null;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initReveal() {
  if (typeof window === "undefined" || prefersReducedMotion()) return;

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.classList.add("is-in");
          observer?.unobserve(el);
          // Drop the hiding class once the reveal has had time to play. After
          // this the element carries no opacity rule at all, so a dropped
          // frame or a paused animation can never leave content invisible.
          window.setTimeout(() => el.classList.remove("will-reveal", "is-in"), 800);
        }
      },
      // positive bottom margin: start the reveal just before the element
      // reaches the fold, so it is already settled by the time it is read
      { threshold: 0, rootMargin: "0px 0px 12% 0px" },
    );

    // printing and "find in page" must never hit content the reveal is holding back
    const revealAll = () => {
      document
        .querySelectorAll(".will-reveal")
        .forEach((el) => el.classList.remove("will-reveal", "is-in"));
    };
    window.addEventListener("beforeprint", revealAll);
  }

  document.querySelectorAll(TARGETS).forEach((el, i) => {
    if (el.classList.contains("will-reveal")) return;
    el.classList.add("will-reveal");
    // a short stagger within a burst, capped so nothing waits long
    (el as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(i, 6) * 60}ms`);
    observer?.observe(el);
  });
}
