import { NavLink, useLocation } from "react-router-dom";
import { BookCallButton } from "@/components/funnel/BookCallButton";
import { WHATSAPP_URL } from "@/data/config";
import { IconWhatsApp } from "@/components/shared/SocialIcons";
import { Wordmark } from "@/components/Wordmark";
import { scrollToSection } from "@/hooks/useScrollDots";

interface NavbarProps {
  scrolled: boolean;
}

/** Two doors: personal brand (coaches, founders) and businesses & events. */
const DOORS = [
  { to: "/", label: "Personal brand" },
  { to: "/shoot", label: "Businesses & Events" },
];

export const Navbar = ({ scrolled }: NavbarProps) => {
  const { pathname } = useLocation();
  const onShoot = pathname.startsWith("/shoot");
  return (
    <nav className={`funnel-nav${scrolled ? " scrolled" : ""}`} aria-label="Primary">
      <div className="funnel-wrap funnel-nav-inner">
        <a
          href="/"
          onClick={(e) => {
            if (window.location.pathname !== "/") return;
            e.preventDefault();
            scrollToSection("hero");
          }}
        >
          <span className="funnel-brand"><Wordmark /></span>
        </a>

        <div className="nav-doors" role="navigation" aria-label="Services">
          {DOORS.map((d) => (
            <NavLink key={d.to} to={d.to} end={d.to === "/"} className={({ isActive }) => `nav-door${isActive ? " is-active" : ""}`}>
              {d.label}
            </NavLink>
          ))}
        </div>

        <div className="funnel-nav-actions">
          <a className="funnel-btn funnel-btn-sm funnel-btn-ghost whatsapp-contact" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><IconWhatsApp />Contact me on WhatsApp</a>
          {onShoot ? (
            <a className="funnel-btn funnel-btn-primary funnel-btn-sm" href="#inquire" onClick={(e) => { e.preventDefault(); scrollToSection("inquire"); }}>Book a shoot</a>
          ) : (
            <BookCallButton size="sm" />
          )}
        </div>
      </div>
    </nav>
  );
};
