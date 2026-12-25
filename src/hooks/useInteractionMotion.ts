import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const REVEAL_TARGETS = [
  ".funnel-section .funnel-wrap > *",
  ".funnel-stats-section .funnel-wrap > *",
  ".funnel-final .funnel-wrap > *",
  ".offer-grid > *",
  ".result-row > *",
  ".funnel-step",
].join(",");

/**
 * Site-wide pointer and scroll motion:
 * - cursor spotlight on cards (sets --mx / --my)
 * - sections rise in as they scroll into view, staggered within grids
 * Skipped entirely for reduced-motion users.
 */
export const useInteractionMotion = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.(".offer-card, .founding-shoots") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    if (typeof IntersectionObserver === "undefined") return () => window.removeEventListener("pointermove", onMove);

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_TARGETS)).filter(
      (el) => !el.closest(".funnel-hero") && !el.querySelector("[data-reveal]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    nodes.forEach((el) => {
      if (el.dataset.reveal !== undefined) return;
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const index = siblings.indexOf(el);
      el.dataset.reveal = "";
      if (index > 0 && index < 6) el.style.setProperty("--reveal-delay", `${index * 0.08}s`);
      // Anything already on screen shows at once, so the first view never flashes.
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-visible");
      else observer.observe(el);
    });
    document.documentElement.classList.add("reveal-ready");

    return () => {
      window.removeEventListener("pointermove", onMove);
      observer.disconnect();
    };
  }, [pathname]);
};
