import { Instagram } from "lucide-react";

/** Featured personal film: proof of shooting, editing and grading in one piece. */
export const BaguioFeature = () => (
  <figure className="baguio-feature">
    <div className="baguio-frame">
      <video
        src="/portfolio/baguio/baguio-2026.mp4"
        poster="/portfolio/baguio/baguio-poster.jpg"
        controls
        playsInline
        preload="none"
        aria-label="Baguio 2026, a travel film shot, edited and colored by Marc"
      />
    </div>
    <figcaption>
      <div>
        <p className="baguio-title">Baguio 2026</p>
        <p className="baguio-meta">Travel film · Shot, edited and colored by Marc · Kodak Vision3 50D / 2383 look</p>
      </div>
      <a className="baguio-link" href="https://www.instagram.com/reel/Dgm0ep1SNNC/" target="_blank" rel="noopener noreferrer">
        <Instagram aria-hidden size={14} />Watch on Instagram
      </a>
    </figcaption>
  </figure>
);
