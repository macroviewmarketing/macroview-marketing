import { useState, type FormEvent } from "react";
import { PenLine, Clapperboard, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionIntro } from "@/components/funnel/SectionIntro";
import { CinemaMonitor } from "@/components/funnel/CinemaMonitor";
import { FilmCredits } from "@/components/funnel/FilmCredits";
import { BaguioFeature } from "@/components/funnel/BaguioFeature";
import { OnSetAbroad } from "@/components/funnel/OnSetAbroad";
import { FoundingShoots } from "@/components/funnel/FoundingShoots";
import { IconWhatsApp } from "@/components/shared/SocialIcons";
import { WHATSAPP_URL } from "@/data/config";
import { useScrollDots, scrollToSection } from "@/hooks/useScrollDots";

const DIFFERENCE = [
  { icon: PenLine, title: "Scripted before we arrive", body: "Hooks, talking points and a shot list built from your offer, so nothing on the day is improvised." },
  { icon: Clapperboard, title: "Directed on set", body: "I coach delivery, re-run the takes that matter and catch the proof shots most crews forget: the product in hand, the before and after, the customer reaction." },
  { icon: Layers, title: "Cut for the feed and for ads", body: "Every shoot is edited into organic reels, ad variations and stills. One shoot day, weeks of output." },
];

export const SHOOT_TYPES = [
  { title: "Brand & business shoots", body: "A month of reels, photos and ad creative from a single day." },
  { title: "Events", body: "Full coverage, plus a highlight reel while people are still talking about it." },
  { title: "Founder & personal brand days", body: "A batch of talking-head content, B-roll and portraits, directed start to finish." },
];

const BUDGETS = ["Under ₱15,000", "₱15,000 to ₱30,000", "₱30,000 to ₱60,000", "₱60,000+", "Not sure yet"];

export const buildShootMessage = (f: Record<string, string>) =>
  [
    "Hi Marc, I'd like to book a shoot.",
    "",
    `Shoot type: ${f.type || "-"}`,
    `Date: ${f.date || "-"}`,
    `Location: ${f.location || "-"}`,
    `What we sell: ${f.business || "-"}`,
    `Budget: ${f.budget || "-"}`,
    f.details ? `Details: ${f.details}` : "",
    "",
    `Name: ${f.name || "-"}`,
  ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");

const ShootPage = () => {
  const { scrolled } = useScrollDots();
  const [form, setForm] = useState<Record<string, string>>({ type: SHOOT_TYPES[0].title, budget: BUDGETS[1] });
  const set = (k: string) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(buildShootMessage(form))}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Navbar scrolled={scrolled} />
      <main id="snap-root" className="funnel">
        <section id="hero" className="funnel-hero offer-hero">
          <div className="funnel-wrap">
            <p className="funnel-eyebrow">On-location shoots</p>
            <h1 className="funnel-h1">
              <span className="funnel-h1-line">Most shoots get pretty footage. </span>
              <span className="funnel-h1-line">Ours get posts that <span className="funnel-accent">sell.</span></span>
            </h1>
            <p className="offer-hero-sub">Before we arrive, we've already written the hooks, planned every shot around what your buyer needs to see, and mapped which clip becomes which post. You leave with a month of content, not a hard drive of B-roll.</p>
            <div className="funnel-cta-row">
              <a className="funnel-btn" href="#inquire" onClick={(e) => { e.preventDefault(); scrollToSection("inquire"); }}>Check your date</a>
            </div>
          </div>
        </section>

        <section id="difference" className="funnel-section border-t border-[var(--f-border)]">
          <div className="funnel-wrap">
            <SectionIntro eyebrow="Why it's different" title="A camera is easy to hire. Direction isn't." />
            <div className="cine-monitor-wrap"><CinemaMonitor /></div>
            <BaguioFeature />
            <FilmCredits />
            <div className="offer-grid">
              {DIFFERENCE.map(({ icon: Icon, title, body }) => (
                <article className="offer-card" key={title}>
                  <Icon className="service-icon" size={30} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <OnSetAbroad />

        <section id="types" className="funnel-section border-t border-[var(--f-border)]">
          <div className="funnel-wrap">
            <SectionIntro eyebrow="What we shoot" title="Pick your shoot.">
              We bring a full production kit: camera, lenses, wireless audio, gimbal and lighting.
            </SectionIntro>
            <div className="offer-grid">
              {SHOOT_TYPES.map(({ title, body }) => (
                <article className="offer-card" key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="founding" className="funnel-section border-t border-[var(--f-border)]">
          <div className="funnel-wrap"><FoundingShoots /></div>
        </section>

        <section id="inquire" className="funnel-final border-t border-[var(--f-border)]">
          <div className="funnel-wrap">
            <h2 className="funnel-final-title">We take a limited number of shoot days each month. <span className="funnel-accent">Check yours.</span></h2>
            <p className="funnel-final-sub">Tell us what you need. We'll confirm the date and send a quote. A deposit locks it in.</p>
            <form className="shoot-form" onSubmit={submit}>
              <label>Shoot type
                <select value={form.type} onChange={set("type")}>
                  {SHOOT_TYPES.map((t) => <option key={t.title}>{t.title}</option>)}
                  <option>Something else</option>
                </select>
              </label>
              <label>Preferred date<input type="date" required value={form.date || ""} onChange={set("date")} /></label>
              <label>Location<input required placeholder="City or venue" value={form.location || ""} onChange={set("location")} /></label>
              <label>What do you sell?<input required placeholder="Your product, service or event" value={form.business || ""} onChange={set("business")} /></label>
              <label>Budget
                <select value={form.budget} onChange={set("budget")}>
                  {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
              <label>Your name<input required value={form.name || ""} onChange={set("name")} /></label>
              <label className="shoot-form-wide">Anything else?<textarea rows={3} placeholder="Goals, references, number of people, deliverables" value={form.details || ""} onChange={set("details")} /></label>
              <button type="submit" className="funnel-btn whatsapp-contact shoot-form-wide"><IconWhatsApp />Send on WhatsApp</button>
            </form>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
};

export default ShootPage;
