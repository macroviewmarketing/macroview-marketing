import { Camera, PartyPopper, Megaphone } from "lucide-react";
import { SectionIntro } from "./SectionIntro";
import { WHATSAPP_URL } from "@/data/config";
import { IconWhatsApp } from "@/components/shared/SocialIcons";

const LOCAL_SERVICES = [
  {
    icon: Camera,
    title: "Business reels & photo shoots",
    image: "/portfolio/shoot/product-food.jpg",
    caption: "Food & product · Baguio 2026",
    body: "We come to your shop, clinic, restaurant or office to film and photograph your products, team and space, then edit reels and photos ready to post.",
    items: ["On-site shoot day", "Edited reels for IG, FB and TikTok", "Product, team and space photos"],
  },
  {
    icon: PartyPopper,
    title: "Event coverage",
    image: "/portfolio/shoot/crowd-street.jpg",
    caption: "Crowds & candids · Baguio 2026",
    body: "Launches, openings, corporate events and celebrations, filmed and photographed, with a fast highlight reel you can post while people are still talking about it.",
    items: ["Photo and video coverage", "Same-week highlight reel", "Full gallery and edited clips"],
  },
  {
    icon: Megaphone,
    title: "Content & marketing retainers",
    image: "/portfolio/shoot/local-shop.jpg",
    caption: "Local shop · Baguio 2026",
    body: "A monthly content plan, regular shoots, edited posts and ad creative that keep your brand visible and bring customers through the door.",
    items: ["Monthly content plan and shoots", "Reels, photos and captions", "Facebook and Instagram ad creative"],
  },
];

export const LocalSection = () => (
  <section id="local" className="funnel-section border-t border-[var(--f-border)]">
    <div className="funnel-wrap">
      <SectionIntro eyebrow="What we shoot" title="Your business is premium. Your content should look it.">
        We show up, direct the shoot and handle every edit, so your content finally matches the quality of what you sell.
      </SectionIntro>
      <div className="offer-grid">
        {LOCAL_SERVICES.map(({ icon: Icon, title, body, items, image, caption }) => (
          <article className="offer-card" key={title}>
            <div className="offer-card-media">
              <img src={image} alt={`${caption}, shot by Marc`} loading="lazy" />
              <span className="offer-card-caption">{caption}</span>
            </div>
            <Icon className="service-icon" size={30} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{body}</p>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <p className="funnel-sub funnel-sub-center" style={{ marginTop: 28 }}>
        Quoted per project or per month. Tell us the date, the place and what you need.
      </p>
      <div className="funnel-cta-row" style={{ marginTop: 20 }}>
        <a className="funnel-btn funnel-btn-ghost whatsapp-contact" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><IconWhatsApp />Get a quote on WhatsApp</a>
      </div>
    </div>
  </section>
);
