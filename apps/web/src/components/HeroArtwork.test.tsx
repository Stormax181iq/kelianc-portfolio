import { describe, expect, it } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import HeroArtwork from "./HeroArtwork";

describe("HeroArtwork (« Un monde à bâtir »)", () => {
  it("exposes an accessible image with the French haiku in title and description", () => {
    render(<HeroArtwork locale="fr" />);
    const img = screen.getByRole("img", { name: /Un monde à bâtir/ });
    expect(img).toBeInTheDocument();
    const desc = document.querySelector("desc");
    expect(desc?.textContent).toContain("Un homme apaisé");
  });

  it("carries the English haiku translation in the English locale", () => {
    render(<HeroArtwork locale="en" />);
    expect(screen.getByRole("img", { name: /A world to build/ })).toBeInTheDocument();
    const desc = document.querySelector("desc");
    expect(desc?.textContent).toContain("a man at peace");
  });

  it("renders deterministically (seeded PRNG, no Math.random at render time)", () => {
    const first = render(<HeroArtwork locale="fr" />).container.innerHTML;
    cleanup();
    const second = render(<HeroArtwork locale="fr" />).container.innerHTML;
    expect(second).toBe(first);
    // The scene contains the expected generated elements.
    expect(first).toContain("hero-artwork");
    expect((first.match(/<path/g) ?? []).length).toBeGreaterThanOrEqual(4);
    expect(first).toContain("led-blink");
    expect(first).toContain("note-drift");
    expect(first).toContain("twinkle");
  });

  it("marks decorative glyphs as aria-hidden", () => {
    const { container } = render(<HeroArtwork locale="en" />);
    const hiddenGroups = container.querySelectorAll("g[aria-hidden='true']");
    expect(hiddenGroups.length).toBeGreaterThanOrEqual(4);
  });
});
