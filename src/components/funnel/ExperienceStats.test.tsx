import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExperienceStats } from "./ExperienceStats";

describe("<ExperienceStats>", () => {
  it("shows the real videos-edited number on first render, not 0", () => {
    render(<ExperienceStats />);
    expect(screen.getByText("10,000+")).toBeInTheDocument();
    expect(screen.queryByText("0+")).toBeNull();
  });
});
