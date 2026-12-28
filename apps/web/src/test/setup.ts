import "@testing-library/jest-dom/vitest";

// jsdom has no canvas 2D context; stub it so HeroCanvas skips drawing
// without spamming "not implemented" errors in the test output.
Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  value: () => null,
  configurable: true,
});
