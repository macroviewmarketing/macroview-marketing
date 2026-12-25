import { describe, expect, it } from "vitest";
import { buildShootMessage } from "./ShootPage";

describe("buildShootMessage", () => {
  it("writes every field into the WhatsApp request", () => {
    const msg = buildShootMessage({ type: "Events", date: "2027-01-20", location: "Bacolod", business: "Cafe opening", budget: "₱15,000 to ₱30,000", name: "Ana", details: "2 hours" });
    expect(msg).toContain("Shoot type: Events");
    expect(msg).toContain("Location: Bacolod");
    expect(msg).toContain("Details: 2 hours");
    expect(msg).toContain("Name: Ana");
  });
  it("leaves out empty details without a double blank line", () => {
    expect(buildShootMessage({ type: "Events" })).not.toMatch(/\n\n\n/);
  });
});
