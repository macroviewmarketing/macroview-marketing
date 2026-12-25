import { describe, it, expect } from "vitest";
import { render as rtlRender, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Footer } from "./Footer";
import {
  BOOKING_EMAIL,
  BOOK_CALL_HREF,
  BUSINESS_LOCATION,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from "@/data/config";

const render = (ui: React.ReactElement) => rtlRender(<MemoryRouter>{ui}</MemoryRouter>);

describe("<Footer>", () => {
  it("links the booking email via mailto:", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: BOOKING_EMAIL })).toHaveAttribute("href", `mailto:${BOOKING_EMAIL}`);
  });

  it("does not print a phone number or tel: link", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector('a[href^="tel:"]')).toBeNull();
    expect(container.textContent).not.toMatch(/\+?63[\s\d]{9,}/);
  });

  it("offers WhatsApp and Book a Call links instead of a phone number", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", WHATSAPP_URL);
    expect(screen.getByRole("link", { name: "Book a Call" })).toHaveAttribute("href", BOOK_CALL_HREF);
  });

  it("links WhatsApp, Instagram and LinkedIn in new tabs", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: /message us on whatsapp/i })).toHaveAttribute("href", WHATSAPP_URL);
    expect(screen.getByRole("link", { name: /instagram/i })).toHaveAttribute("href", INSTAGRAM_URL);
    const linkedin = screen.getByRole("link", { name: /linkedin/i });
    expect(linkedin).toHaveAttribute("href", LINKEDIN_URL);
    expect(linkedin).toHaveAttribute("target", "_blank");
  });

  it("links the legal pages", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy-policy");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms-and-conditions");
    expect(screen.getByRole("link", { name: "Refunds" })).toHaveAttribute("href", "/refund-policy");
  });

  it("shows only the city and province, not a street address", () => {
    const { container } = render(<Footer />);
    expect(screen.getByText("Talisay City, Negros Occidental")).toBeInTheDocument();
    expect(BUSINESS_LOCATION).toBe("Talisay City, Negros Occidental");
    expect(container.textContent).not.toMatch(/Bangga|Zone 2|6115/i);
  });

  it("displays the current year in the copyright line", () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${year} Macroview\\.`))).toBeInTheDocument();
  });
});
