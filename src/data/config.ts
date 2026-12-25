export const BRAND_NAME = "Macroview";

export const BOOKING_EMAIL = "macroviewmarketing@gmail.com";

export const GMAIL_COMPOSE_URL =
  `https://mail.google.com/mail/?view=cm&to=${BOOKING_EMAIL}&su=Book%20a%20Call%20%E2%80%94%20Macroview`;

/**
 * Calendar link for discovery calls.
 * If set to null, every "Book a Call" button falls back to the Gmail compose window.
 */
export const BOOKING_URL: string | null = "https://calendly.com/macroviewmarketing/30min";

/** Where every "Book a Call" button on the site points. */
export const BOOK_CALL_URL = BOOKING_URL ?? GMAIL_COMPOSE_URL;
/** Every "Book a call" goes to the calendar on our own homepage. */
export const BOOK_CALL_HREF = "/#book";

/**
 * WhatsApp number, used only to build WHATSAPP_URL.
 * Kept out of visible page text for privacy: the site never prints it or links it via tel:.
 */
const WHATSAPP_NUMBER = "639494634459";

export const LINKEDIN_URL = "https://www.linkedin.com/company/macroviewdigital/";

export const INSTAGRAM_HANDLE = "@macroview.marc";
export const INSTAGRAM_URL = "https://www.instagram.com/macroview.marc/";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const LOCATION = "Philippines";
export const TIMEZONE = "Asia/Manila";
export const UTC_OFFSET = "UTC+8";

/** Public business location. City and province only: the full registered street address is kept off the site for privacy. */
export const BUSINESS_LOCATION = "Talisay City, Negros Occidental";

/** Registered trade name (DTI Business Name No. 7180861). */
export const TRADE_NAME = "Macroview Digital Marketing Services";

/** Registered proprietor (BIR Certificate of Registration). */
export const LEGAL_ENTITY_NAME = "Mark Jason Jamison Marcelino";

export const SITE_META = {
  title: "Macroview | Content Studio for Coaches & Founders",
  description:
    "Macroview is a content studio for coaches and founders: strategy, scripts, filming and editing for content that turns attention into clients.",
  url: "https://www.macroviewmarketing.com",
};
