import { ArrowRight } from "lucide-react";
import { BOOK_CALL_URL } from "@/data/config";
import { scrollToSection } from "@/hooks/useScrollDots";

/** On pages with the inline calendar, scroll to it instead of opening Calendly in a new tab. */
const scrollToCalendar = (e: { preventDefault: () => void }) => {
  if (!document.getElementById("book-calendar")) return;
  e.preventDefault();
  scrollToSection("book");
};

interface BookCallButtonProps {
  label?: string;
  size?: "sm" | "md";
  className?: string;
}

export const BookCallButton = ({ label = "Book a Call", size = "md", className = "" }: BookCallButtonProps) => (
  <a
    href={BOOK_CALL_URL}
    target="_blank"
    rel="noopener noreferrer"
    onClick={scrollToCalendar}
    className={`funnel-btn funnel-btn-primary${size === "sm" ? " funnel-btn-sm" : ""} ${className}`}
  >
    {label}
    {size === "md" && <ArrowRight aria-hidden className="h-4 w-4" />}
  </a>
);

export const CtaRow = ({ label }: { label?: string }) => (
  <div className="funnel-cta-row">
    <BookCallButton label={label} />
  </div>
);
