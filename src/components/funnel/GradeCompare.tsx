import { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

const FRAMES = [
  { id: "104", title: "Night portrait" },
  { id: "186", title: "Golden hour" },
  { id: "145", title: "Street" },
  { id: "60", title: "City" },
];
const src = (id: string, look: "flat" | "graded") => `/portfolio/grade/baguio-${id}-${look}.jpg`;

/**
 * Before/after grade slider. Sharp stills from Baguio 2026: the graded frame underneath,
 * the flat log look on top, clipped at the handle. Drag, click or use the arrow keys.
 */
export const GradeCompare = () => {
  const [frame, setFrame] = useState(FRAMES[0].id);
  const [pos, setPos] = useState(50);
  const [hinted, setHinted] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  // One gentle sweep the first time it scrolls into view, so people see it moves.
  useEffect(() => {
    const el = stage.current;
    if (!el || hinted || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setHinted(true);
      const steps = [32, 68, 50];
      steps.forEach((p, i) => window.setTimeout(() => setPos(p), 500 + i * 650));
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [hinted]);

  const moveTo = (clientX: number) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  // Preload the other frames so switching is instant.
  useEffect(() => {
    FRAMES.forEach((f) => { new Image().src = src(f.id, "flat"); new Image().src = src(f.id, "graded"); });
  }, []);

  return (
    <div className="grade-compare">
      <div
        ref={stage}
        className={`grade-stage${dragging.current ? " is-dragging" : ""}`}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); moveTo(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) moveTo(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <img className="grade-img" src={src(frame, "graded")} alt="Baguio 2026 frame, final cinema grade" draggable={false} />
        <img className="grade-img grade-flat" src={src(frame, "flat")} alt="" aria-hidden draggable={false} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="grade-label grade-label-left">Log · Flat</span>
        <span className="grade-label grade-label-right">Graded</span>
        <div className="grade-handle" style={{ left: `${pos}%` }} aria-hidden>
          <span className="grade-knob"><ChevronsLeftRight size={18} /></span>
        </div>
        <input
          className="grade-range"
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare the flat log footage with the final grade"
        />
      </div>
      <div className="grade-foot">
        <div className="grade-thumbs" role="tablist" aria-label="Frames">
          {FRAMES.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={frame === f.id} className={`grade-thumb${frame === f.id ? " is-active" : ""}`} onClick={() => setFrame(f.id)}>
              <img src={src(f.id, "graded")} alt="" loading="lazy" />
              <span>{f.title}</span>
            </button>
          ))}
        </div>
        <p className="grade-note">Drag to compare. Baguio 2026, shot, edited and graded by Marc. The flat side is a log-style preview made from the final frame.</p>
      </div>
    </div>
  );
};
