/* Scroll-triggered reveals.
 *
 * Anything marked [data-reveal] starts offset and transparent, then animates in
 * once when it first enters the viewport. Children marked [data-reveal-stagger]
 * inherit a per-index delay so groups cascade instead of popping at once.
 *
 * The "starts hidden" rule lives behind `html.js` in CSS, so without JS every
 * element is simply visible. Elements are unobserved after firing — reveals do
 * not replay on scroll-up.
 */

export function initReveal() {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!items.length) return;

  // Reduced motion: show everything immediately, observe nothing.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    // Fire slightly before the element is fully on screen.
    { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
  );

  items.forEach((el) => {
    el.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((child, i) => {
      child.style.setProperty("--stagger", String(i));
    });
    observer.observe(el);
  });
}
