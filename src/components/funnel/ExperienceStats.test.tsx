import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExperienceStats } from "./ExperienceStats";

describe("<ExperienceStats>", () => {
  it("shows years and brands, without a videos-edited count", () => {
    render(<ExperienceStats />);
    expect(screen.getByText("4+ Years")).toBeInTheDocument();
    expect(screen.getByText("10+")).toBeInTheDocument();
    expect(screen.queryByText(/videos edited/i)).toBeNull();
  });
});
