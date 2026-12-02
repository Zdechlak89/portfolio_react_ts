import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ContactSection from "./ContactSection";

describe("ContactSection", () => {
  it("no longer renders a contact form", () => {
    render(<ContactSection />);

    expect(screen.queryByRole("form")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("links to email, phone and LinkedIn", () => {
    render(<ContactSection />);
    const cards = within(screen.getByRole("list"));

    expect(
      cards.getByRole("link", { name: /emilaugustynowicz@gmail\.com/i }),
    ).toHaveAttribute("href", "mailto:emilaugustynowicz@gmail.com");
    expect(
      cards.getByRole("link", { name: /\+48 504 904 245/ }),
    ).toHaveAttribute("href", "tel:+48504904245");

    const linkedIn = cards.getByRole("link", { name: /linkedin/i });
    expect(linkedIn).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/emil-augustynowicz/",
    );
    expect(linkedIn).toHaveAttribute("target", "_blank");
    expect(linkedIn).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("shows location as plain text, not a link", () => {
    render(<ContactSection />);

    expect(screen.getByText("Lublin, Poland")).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /lublin/i }),
    ).not.toBeInTheDocument();
  });
});
