import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

type Shot = { src: string; poster?: string; title: string; meta: string; tall?: boolean; href?: string; still?: boolean };
const IG_BAGUIO = "https://www.instagram.com/reel/Dgm0ep1SNNC/";
const SHOTS: Shot[] = [
  { src: "/portfolio/reel/baguio-park.mp4", poster: "/portfolio/reel/baguio-park.jpg", title: "Golden hour", meta: "Baguio 2026 · Shot, edited & graded", href: IG_BAGUIO },
  { src: "/portfolio/abroad/dubai-set-loop.mp4", poster: "/portfolio/abroad/dubai-set-poster.jpg", title: "Podcast set", meta: "Dubai · On set", tall: true },
  { src: "/portfolio/reel/baguio-night.mp4", poster: "/portfolio/reel/baguio-night.jpg", title: "Night exteriors", meta: "Baguio 2026 · Available light", href: IG_BAGUIO },
  { src: "/portfolio/reel/baguio-market.mp4", poster: "/portfolio/reel/baguio-market.jpg", title: "Street portrait", meta: "Baguio 2026 · Directed talent", href: IG_BAGUIO },
  { src: "/portfolio/abroad/dubai-yacht.jpg", title: "On location", meta: "Dubai · Yacht shoot", still: true },
  { src: "/portfolio/reel/baguio-street.mp4", poster: "/portfolio/reel/baguio-street.jpg", title: "Tam-awan Village", meta: "Baguio 2026 · Night", href: IG_BAGUIO },
  { src: "/portfolio/reel/baguio-city.mp4", poster: "/portfolio/reel/baguio-city.jpg", title: "Locations", meta: "Baguio 2026 · Travel film", href: IG_BAGUIO },
];

/** Auto-moving filmstrip of real shoots, same motion as the reel examples, but it loops. */
export const ShootReel = () => {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const moving = !paused && !reduced && visible && !hover;

  useEffect(() => {
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(pref.matches);
    update();
    pref.addEventListener("change", update);
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (io && rail.current) io.observe(rail.current);
    return () => { pref.removeEventListener("change", update); io?.disconnect(); };
  }, []);

  useEffect(() => {
    rail.current?.querySelectorAll("video").forEach((v) => {
      if (visible && !paused) void v.play().catch(() => {});
      else if (!v.paused) v.pause();
    });
  }, [visible, paused]);

  useEffect(() => {
    if (!moving) return;
    let frame = 0, previous = 0, endSince = 0;
    let position = rail.current?.scrollLeft ?? 0;
    let lastWritten = position;
    const advance = (now: number) => {
      const node = rail.current;
      if (!node) return;
      const max = Math.max(0, node.scrollWidth - node.clientWidth);
      if (Math.abs(node.scrollLeft - lastWritten) > 1) { position = node.scrollLeft; endSince = 0; }
      if (previous) position = Math.min(max, position + Math.min(now - previous, 50) * 0.045);
      node.scrollLeft = position;
      lastWritten = node.scrollLeft;
      if (position >= max - 1) {
        if (!endSince) endSince = now;
        if (now - endSince >= 2200) { node.scrollTo({ left: 0, behavior: "smooth" }); position = 0; lastWritten = 0; endSince = 0; previous = 0; frame = window.setTimeout(() => (frame = requestAnimationFrame(advance)), 900) as unknown as number; return; }
      }
      previous = now;
      frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    return () => { cancelAnimationFrame(frame); clearTimeout(frame); };
  }, [moving]);

  const step = (dir: number) => {
    const node = rail.current;
    const card = node?.querySelector<HTMLElement>(".shoot-card");
    if (node && card) node.scrollBy({ left: dir * (card.clientWidth + 20), behavior: "smooth" });
  };

  return (
    <div className="shoot-reel">
      <div className="shoot-reel-bar">
        <p className="shoot-reel-hint">Real shoots. Shot, edited and graded by Marc.</p>
        <div className="selected-work-controls" aria-label="Shoot reel controls">
          <button type="button" aria-label="Previous shot" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
          <button type="button" aria-label={paused ? "Play the reel" : "Pause the reel"} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          <button type="button" aria-label="Next shot" onClick={() => step(1)}><ArrowRight size={18} /></button>
        </div>
      </div>
      <div ref={rail} className="shoot-rail" role="region" aria-label="Shoot examples" tabIndex={0}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); } }}>
        {SHOTS.map((s) => {
          const media = s.still
            ? <img src={s.src} alt="" loading="lazy" />
            : <video src={s.src} poster={s.poster} muted loop playsInline preload="none" aria-hidden="true" />;
          const body = (
            <>
              <div className="shoot-card-media">{media}{s.href && <span className="shoot-card-watch">Watch the film <ArrowUpRight size={14} aria-hidden /></span>}</div>
              <p className="shoot-card-title">{s.title}</p>
              <p className="shoot-card-meta">{s.meta}</p>
            </>
          );
          return (
            <article key={s.src} className={`shoot-card${s.tall ? " is-tall" : ""}`}>
              {s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.title}, ${s.meta}. Watch on Instagram`}>{body}</a> : body}
            </article>
          );
        })}
      </div>
    </div>
  );
};
