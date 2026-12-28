import { describe, expect, it } from "vitest";
import { formatMonth } from "./Timeline";

describe("formatMonth", () => {
  it("formats French months as whole capitalized words", () => {
    expect(formatMonth("2022-02", "fr")).toBe("Février 2022");
    expect(formatMonth("2025-09", "fr")).toBe("Septembre 2025");
    expect(formatMonth("2025-12", "fr")).toBe("Décembre 2025");
  });

  it("formats English months as whole words", () => {
    expect(formatMonth("2022-02", "en")).toBe("February 2022");
    expect(formatMonth("2025-09", "en")).toBe("September 2025");
  });

  it("leaves unparseable input untouched", () => {
    expect(formatMonth("unknown", "fr")).toBe("unknown");
  });
});
