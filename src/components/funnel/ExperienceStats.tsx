import { useEffect, useRef, useState } from "react";

const VIDEOS_EDITED = 10000;

export const ExperienceStats = () => {
  const root = useRef<HTMLDivElement>(null);
  // Start at the real number so the first render (and any pre-render, screenshot or
  // reader that never scrolls) shows "10,000+", never "0+". The count-up only runs
  // once the stat is about to scroll into view.
  const [count, setCount] = useState(VIDEOS_EDITED);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined" || !root.current) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1400, 1);
        setCount(Math.round(VIDEOS_EDITED * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      // Fires slightly before the stat enters the viewport, so the reset to 0 is never seen.
    }, { rootMargin: "0px 0px 80px 0px" });
    observer.observe(root.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div ref={root} className="experience-stats">
      <div><p className="experience-number" aria-label="10,000 plus, estimated"><span aria-hidden="true">{count.toLocaleString("en-US")}+</span></p><p>Videos edited <span className="estimate-tag">Estimated</span></p></div>
      <div><p className="experience-number experience-years">4+ Years</p><p>In content & creative</p></div>
      <div><p className="experience-number experience-revenue">$10K to $100K</p><p>Monthly revenue reported by clients</p></div>
    </div>
  );
};
