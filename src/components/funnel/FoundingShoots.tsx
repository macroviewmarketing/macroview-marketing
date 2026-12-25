import { WHATSAPP_URL } from "@/data/config";
import { IconWhatsApp } from "@/components/shared/SocialIcons";

const APPLY_TEXT = "Hi Marc, I'd like to apply for a Q1 founding case-study shoot.\nBusiness:\nLocation:\nWhat we sell:";

/** Q1 teaser: free founding shoots in exchange for a published case study. */
export const FoundingShoots = () => (
  <aside className="founding-shoots" aria-labelledby="founding-title">
    <p className="funnel-eyebrow">Q1 2027 · Founding case studies</p>
    <h3 id="founding-title" className="founding-title">We'd rather show you than tell you.</h3>
    <p className="founding-body">
      In Q1 we're filming a small number of local businesses for free. In return, we publish the full case study: the plan,
      the shoot, the edit and the numbers after. Once the spots are filled, every shoot after is paid.
    </p>
    <a className="funnel-btn whatsapp-contact" href={`${WHATSAPP_URL}?text=${encodeURIComponent(APPLY_TEXT)}`} target="_blank" rel="noopener noreferrer">
      <IconWhatsApp />Apply for a founding shoot
    </a>
  </aside>
);
