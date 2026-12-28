import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HeroCanvas, { createScene } from "./HeroCanvas";

describe("createScene (seeded hero landscape)", () => {
  it("is deterministic for the same seed", () => {
    expect(createScene(42)).toEqual(createScene(42));
  });

  it("differs for a different seed", () => {
    expect(createScene(42)).not.toEqual(createScene(43));
  });

  it("generates the expected elements in normalized coordinates", () => {
    const scene = createScene();
    expect(scene.ridges).toHaveLength(5);
    expect(scene.stars.length).toBeGreaterThan(50);
    expect(scene.notes.length).toBeGreaterThanOrEqual(5);
    expect(scene.shimmers.length).toBeGreaterThan(5);
    for (const ridge of scene.ridges) {
      expect(ridge.points.length).toBeGreaterThan(50);
      for (const p of ridge.points) {
        expect(p.y).toBeGreaterThan(0);
        expect(p.y).toBeLessThan(1);
      }
    }
    for (const s of scene.stars) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThanOrEqual(1);
      expect(s.y).toBeGreaterThanOrEqual(0);
      expect(s.y).toBeLessThan(1);
    }
  });
});

describe("HeroCanvas", () => {
  it("exposes an accessible image carrying the French haiku", () => {
    render(<HeroCanvas locale="fr" />);
    expect(screen.getByRole("img", { name: /Un monde à bâtir/ })).toBeInTheDocument();
  });

  it("carries the English haiku translation in the English locale", () => {
    render(<HeroCanvas locale="en" />);
    expect(screen.getByRole("img", { name: /A world to build/ })).toBeInTheDocument();
  });

  it("renders the canvas element", () => {
    const { container } = render(<HeroCanvas locale="fr" />);
    expect(container.querySelector("canvas.hero-canvas")).not.toBeNull();
  });
});
