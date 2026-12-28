import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import LinkifiedText from "./LinkifiedText";

describe("LinkifiedText", () => {
  it("turns a URL into a hyperlink", () => {
    render(<LinkifiedText text="See https://example.com/page for details" />);
    const link = screen.getByRole("link", { name: "https://example.com/page" });
    expect(link).toHaveAttribute("href", "https://example.com/page");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("keeps trailing punctuation and parentheses out of the link", () => {
    render(<LinkifiedText text="Wiki (https://wiki.example.com/Seaside), noted." />);
    expect(screen.getByRole("link", { name: "https://wiki.example.com/Seaside" })).toBeInTheDocument();
  });

  it("does not inject HTML", () => {
    const { container } = render(<LinkifiedText text={'<img src=x onerror=alert(1)> https://example.com'} />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toContain("<img src=x onerror=alert(1)>");
  });

  it("renders plain text without URLs unchanged", () => {
    const { container } = render(<LinkifiedText text="Just text." />);
    expect(container.textContent).toBe("Just text.");
    expect(screen.queryByRole("link")).toBeNull();
  });
});
