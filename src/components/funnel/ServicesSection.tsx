import { Clapperboard, Sprout, Compass, MapPin } from "lucide-react";
import { SectionIntro } from "./SectionIntro";
import { BookCallButton } from "./BookCallButton";
import { Link } from "react-router-dom";

export const ServicesSection = () => (
  <section id="services" className="funnel-section border-t border-[var(--f-border)]">
    <div className="funnel-wrap">
      <SectionIntro eyebrow="How we can help" title="Two ways to work with us.">
        Send us your footage from anywhere in the world, or have us shoot it for you.
      </SectionIntro>

      <div className="offer-grid offer-grid-two">
        <article className="offer-card">
          <div className="offer-card-media"><img src="/portfolio/abroad/dubai-podcast-set.jpg" alt="Podcast shoot for a coach, two cameras and softbox lighting" loading="lazy" /></div>
          <p className="card-tag">Done with you · Worldwide</p>
          <h3>Coaches & personal brands</h3>
          <p>You film. We handle everything else: strategy, scripts, editing and ad creative that turns what you know into booked calls.</p>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            <li><Sprout size={14} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />Organic content: research, scripts, reels and carousels</li>
            <li><Clapperboard size={14} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />Video editing and ad creative from your footage</li>
            <li><Compass size={14} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />Content audits, strategy sprints and focused projects</li>
          </ul>
          <BookCallButton label="Book a call" />
        </article>

        <article className="offer-card">
          <div className="offer-card-media"><img src="/portfolio/baguio/baguio-storefront.jpg" alt="Street-level shot of a busy bazaar storefront, graded for film" loading="lazy" /></div>
          <p className="card-tag">Done for you · On location</p>
          <h3>Businesses & events</h3>
          <p>We plan it, shoot it and edit it. Reels, photos and event coverage, without you ever touching a camera.</p>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            <li><MapPin size={14} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />Business reels and photo shoots</li>
            <li><MapPin size={14} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />Event coverage with fast highlight reels</li>
            <li><MapPin size={14} aria-hidden="true" style={{ display: "inline", marginRight: 6 }} />Monthly content and marketing retainers</li>
          </ul>
          <Link className="funnel-btn funnel-btn-ghost" to="/shoot">See businesses &amp; events</Link>
        </article>
      </div>
    </div>
  </section>
);
