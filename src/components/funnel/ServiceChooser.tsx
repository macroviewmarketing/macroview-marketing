import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";

const KEY = "mv-service-choice";

/** First visit to the homepage: pick Personal brand or Businesses & Events before anything else. */
export const ServiceChooser = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let seen = false;
    try { seen = Boolean(window.localStorage.getItem(KEY)); } catch { seen = true; }
    if (!seen && !window.location.hash) setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") choose("personal"); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  });

  const choose = (choice: "personal" | "business") => {
    try { window.localStorage.setItem(KEY, choice); } catch { /* private mode */ }
    setOpen(false);
    if (choice === "business") navigate("/shoot");
  };

  if (!open) return null;
  return createPortal(
    <div className="chooser" role="dialog" aria-modal="true" aria-labelledby="chooser-title">
      <div className="chooser-panel">
        <button type="button" className="chooser-close" aria-label="Close and see personal brand" onClick={() => choose("personal")}><X size={18} /></button>
        <p className="funnel-eyebrow">Welcome to Macroview</p>
        <h2 id="chooser-title" className="chooser-title">What do you need?</h2>
        <div className="chooser-options">
          <button type="button" className="chooser-option" onClick={() => choose("personal")} autoFocus>
            <span className="chooser-media"><img src="/portfolio/abroad/dubai-podcast-set.jpg" alt="" /></span>
            <span className="chooser-body">
              <span className="chooser-name">Personal brand</span>
              <span className="chooser-desc">For coaches and founders. Strategy, scripts, editing and ads that turn content into clients.</span>
              <span className="chooser-go">Show me <ArrowRight size={16} aria-hidden /></span>
            </span>
          </button>
          <button type="button" className="chooser-option" onClick={() => choose("business")}>
            <span className="chooser-media"><img src="/portfolio/shoot/dubai-mastermind.jpg" alt="" /></span>
            <span className="chooser-body">
              <span className="chooser-name">Businesses &amp; Events</span>
              <span className="chooser-desc">We come to you. Business reels, photo shoots and event coverage, filmed and edited.</span>
              <span className="chooser-go">Show me <ArrowRight size={16} aria-hidden /></span>
            </span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};
