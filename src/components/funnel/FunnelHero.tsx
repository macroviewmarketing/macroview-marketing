import { HERO } from "@/data/funnel";
import { BookCallButton } from "./BookCallButton";
import { scrollToSection } from "@/hooks/useScrollDots";

export const FunnelHero = ({ showPricing = false }: { showPricing?: boolean }) => (
  <section id="hero" className="funnel-hero offer-hero">
    <div className="funnel-wrap">
      <p className="funnel-eyebrow">Content studio for coaches & founders</p>
      <h1 className="funnel-h1">
        <span className="funnel-h1-line">{HERO.headlineLine1} </span>
        <span className="funnel-h1-line">{HERO.headlineLine2} <span className="funnel-accent">{HERO.headlineAccent}</span></span>
      </h1>
      <p className="offer-hero-sub">Macroview is the creative team behind coaches and founders who sell through content. Strategy, scripts, filming and editing from people who understand the sale, not just the timeline.</p>
      <div className="funnel-cta-row">
        <a className="funnel-btn funnel-btn-ghost" href={showPricing ? "#packages" : "#work"} onClick={(e) => { e.preventDefault(); scrollToSection(showPricing ? "packages" : "work"); }}>{showPricing ? "Explore packages" : "See the work"}</a>
        <BookCallButton />
      </div>
    </div>
  </section>
);
