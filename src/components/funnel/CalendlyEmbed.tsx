import { useEffect } from "react";
import { BOOKING_URL } from "@/data/config";

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

/** Inline Calendly scheduler. Renders nothing when no booking URL is set. */
export const CalendlyEmbed = () => {
  useEffect(() => {
    if (!BOOKING_URL || document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  if (!BOOKING_URL) return null;
  const url = `${BOOKING_URL}?hide_gdpr_banner=1&hide_event_type_details=1&hide_landing_page_details=1&background_color=0a0a0a&text_color=ffffff&primary_color=c9382a`;
  return <div id="book-calendar" className="calendly-inline-widget calendly-embed" data-url={url} />;
};
