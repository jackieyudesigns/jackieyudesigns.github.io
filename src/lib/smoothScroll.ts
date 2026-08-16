/* Inertia ("smooth") scrolling.
 *
 * This virtualizes the mouse wheel and eases the real window scroll position
 * toward a target each frame. It deliberately does NOT use the older
 * transform-a-fixed-wrapper technique, because that breaks position: sticky,
 * browser find-in-page, and the native scrollbar. Here the page scroll is
 * still genuinely the page scroll — it just arrives smoothly.
 *
 * Touch scrolling is left completely native: mobile browsers already have
 * good momentum, and overriding it usually makes things worse.
 */

const EASE = 0.09; // 0 = never arrives, 1 = instant. Lower feels heavier.
const LINE_HEIGHT = 16; // px per "line" for mice that report deltaMode = 1
const SETTLE = 0.4; // px — close enough to stop animating

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function initSmoothScroll() {
  // Respect the OS setting, and skip touch-primary devices entirely.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!matchMedia("(pointer: fine)").matches) return;

  /* CSS `scroll-behavior: smooth` (set in base.css for the no-JS case) would
   * give every per-frame scrollTo below its own easing animation, and the two
   * easings fight each other into a laggy mess. Hand control to this module. */
  document.documentElement.style.scrollBehavior = "auto";

  let target = window.scrollY;
  let running = false;

  const maxScroll = () =>
    Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);

  function frame() {
    const delta = target - window.scrollY;

    if (Math.abs(delta) < SETTLE) {
      window.scrollTo(0, target);
      running = false;
      return;
    }

    window.scrollTo(0, window.scrollY + delta * EASE);
    requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  function onWheel(event: WheelEvent) {
    // Ctrl+wheel is pinch-zoom; never intercept it.
    if (event.ctrlKey) return;

    // Let genuinely scrollable inner areas (opt-in) keep native behavior.
    if ((event.target as Element | null)?.closest?.("[data-native-scroll]")) return;

    event.preventDefault();

    const deltaY = event.deltaMode === 1 ? event.deltaY * LINE_HEIGHT : event.deltaY;
    target = clamp(target + deltaY, 0, maxScroll());
    start();
  }

  /* Anything that moves the page by other means — scrollbar drag, keyboard,
   * anchor jumps, focus moves, browser scroll restoration — has to re-sync the
   * target, or the next wheel tick would yank the page back. */
  function resync() {
    if (!running) target = window.scrollY;
  }

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", resync, { passive: true });
  window.addEventListener("focusin", resync);
  window.addEventListener("resize", () => {
    target = clamp(target, 0, maxScroll());
  });
}
