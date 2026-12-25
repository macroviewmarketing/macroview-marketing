import { scrollToSection } from "@/hooks/useScrollDots";
import { ArrowUpRight } from "lucide-react";

export const FounderSection = () => (
  <section id="founder" className="funnel-section founder-section border-t border-[var(--f-border)]" aria-labelledby="founder-title">
    <div className="funnel-wrap founder-layout">
      <figure className="founder-portrait">
        <img src="/images/marc-founder.jpg" alt="Marc, founder of Macroview, seated in a cinema" width="900" height="1200" loading="lazy" />
        <figcaption>Marc Marcelino <span>Founder, Macroview</span></figcaption>
      </figure>
      <div className="founder-story">
        <p className="funnel-eyebrow">Meet the person behind Macroview</p>
        <h2 id="founder-title" className="funnel-title">Creative shaped<br />by sales.</h2>
        <p className="founder-lead">I’m Marc. For four years I’ve edited and directed ads, VSLs and organic content for high-ticket coaches. The biggest lesson: pretty doesn’t sell. Clarity does.</p>
        <p>Most editors think in cuts and transitions. I think in buyers: what they want, what they doubt and what they need to believe before they pay. Every hook, story and call to action is built around that.</p>
        <p>That’s why our clients don’t just post more. They sign more. Macroview is now a small team of editors, designers and creators. I’ve filmed on location from the Philippines to Dubai, and I still direct every brand we take on.</p>
        <p>We keep the roster small on purpose. You get senior creative direction, not a ticket in a queue.</p>
        <p>If your offer is real and your content isn’t pulling its weight, that’s exactly the gap we close.</p>
        <a className="funnel-btn founder-cta" href="/#book" onClick={(e) => { if (document.getElementById("book-calendar")) { e.preventDefault(); scrollToSection("book"); } }}>See if we’re a fit <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
);
