import { Instagram } from "lucide-react";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/data/config";
import { IconWhatsApp } from "@/components/shared/SocialIcons";
import { CalendlyEmbed } from "./CalendlyEmbed";

export const FinalCta = () => (
  <section id="book" className="funnel-final border-t border-[var(--f-border)]">
    <div className="funnel-wrap">
      <h2 className="funnel-final-title">
        Your expertise deserves content that sells it. <span className="funnel-accent">Let's build it.</span>
      </h2>
      <p className="funnel-final-sub">
        A 30-minute call. We'll look at your offer, your content and your funnel, and tell you exactly where we'd start.
      </p>
      <CalendlyEmbed />
      <div className="funnel-cta-row !mt-0">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="funnel-btn funnel-btn-ghost">
          <IconWhatsApp />
          Contact me on WhatsApp
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="funnel-btn funnel-btn-ghost">
          <Instagram aria-hidden />
          Instagram
        </a>
      </div>
      <p className="funnel-final-foot">Rather message first? DM us on WhatsApp or Instagram.</p>
    </div>
  </section>
);
