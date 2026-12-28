import { describe, expect, it } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "./Contact";
import { ContentProvider } from "../i18n/ContentContext";

const content = {
  "contact.page": {
    kicker: "Contact",
    title: "Contact me",
    intro: "Write to me by email.",
    revealLabel: "Show my email address",
    copyLabel: "Copy address",
    copiedLabel: "Address copied",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
};

globalThis.fetch = (async (url: string) => {
  if (url.startsWith("/api/content")) {
    return { ok: true, json: async () => ({ locale: "en", content }) } as Response;
  }
  return {
    ok: true,
    json: async () => ({
      siteTitle: "T",
      githubUsername: "u",
      githubUrl: "https://github.com/u",
      linkedinUrl: "https://linkedin.com/in/u",
      learningPortfolioPublished: false,
      cvEn: null,
      cvFr: null,
    }),
  } as Response;
}) as typeof fetch;

function renderContact() {
  return render(
    <MemoryRouter initialEntries={["/en/contact"]}>
      <ContentProvider locale="en">
        <Contact />
      </ContentProvider>
    </MemoryRouter>,
  );
}

describe("Contact (email reveal, no form)", () => {
  it("never shows the email address as plain text before the visitor asks", async () => {
    renderContact();
    await screen.findByText("Contact me");
    expect(screen.queryByText(/kelian\.chalier@/)).not.toBeInTheDocument();
    expect(document.body.innerHTML).not.toContain("@etu.umontpellier.fr");
    expect(screen.queryByRole("form")).not.toBeInTheDocument();
  });

  it("reveals a mailto link only after the visitor clicks the button", async () => {
    renderContact();
    const button = await screen.findByRole("button", { name: /Show my email address/ });
    fireEvent.click(button);
    const link = await screen.findByRole("link", { name: "kelian.chalier@etu.umontpellier.fr" });
    expect(link.getAttribute("href")).toBe("mailto:kelian.chalier@etu.umontpellier.fr");
  });

  it("keeps the GitHub and LinkedIn links", async () => {
    renderContact();
    await waitFor(() => expect(screen.getByRole("link", { name: /GitHub/ })).toBeInTheDocument());
    expect(screen.getByRole("link", { name: /LinkedIn/ })).toBeInTheDocument();
  });
});
