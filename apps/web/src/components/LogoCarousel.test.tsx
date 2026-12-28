import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import LogoCarousel from "./LogoCarousel";
import { ContentProvider } from "../i18n/ContentContext";

const content = {
  "home.sections": { ribbonTitle: "Experience and commitments", ribbonSubtitle: "Sub" },
  "home.logos": [
    { name: "PEL", url: "https://pelhq.eu", logo: "/logos/pel.png" },
    { name: "Decathlon", url: "https://www.decathlon.fr", logo: "/logos/decathlon.png" },
  ],
};

globalThis.fetch = (async (url: string) => {
  if (url.startsWith("/api/content")) {
    return { ok: true, json: async () => ({ locale: "en", content }) } as Response;
  }
  return { ok: true, json: async () => ({}) } as Response;
}) as typeof fetch;

describe("LogoCarousel", () => {
  it("renders each organisation as a link to its website, with the loop duplicate hidden", async () => {
    render(
      <ContentProvider locale="en">
        <LogoCarousel />
      </ContentProvider>,
    );
    await waitFor(() => expect(screen.getAllByText("PEL").length).toBeGreaterThan(0));
    const links = screen.getAllByRole("link", { name: /PEL/ });
    // One visible link per item; the duplicate row is aria-hidden.
    expect(links.length).toBe(1);
    expect(links[0]).toHaveAttribute("href", "https://pelhq.eu");
    expect(links[0]).toHaveAttribute("target", "_blank");
    const decathlon = screen.getByRole("link", { name: /Decathlon/ });
    expect(decathlon).toHaveAttribute("href", "https://www.decathlon.fr");
    const hiddenRows = document.querySelectorAll(".logo-track[aria-hidden='true']");
    expect(hiddenRows.length).toBe(1);
    const imgs = document.querySelectorAll(".logo-tile img");
    expect(imgs.length).toBe(4); // 2 items x 2 rows (loop duplicate)
  });
});
