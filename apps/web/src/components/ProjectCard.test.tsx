import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { ContentProvider } from "../i18n/ContentContext";

// Minimal fetch stub: the provider fetches /api/content and /api/settings.
const content = {
  "projects.page": {
    readMore: "Read more",
    filterAcademic: "Academic",
    filterPersonal: "Personal",
    filterProfessional: "Professional",
  },
};
globalThis.fetch = (async (url: string) => {
  if (url.startsWith("/api/content")) {
    return { ok: true, json: async () => ({ locale: "en", content }) } as Response;
  }
  return { ok: true, json: async () => ({}) } as Response;
}) as typeof fetch;

const project = {
  slug: "parloir-blog",
  category: "personal" as const,
  title: "Parloir blog",
  summary: "A personal blog engine.",
  tech: ["TypeScript", "React"],
  image: null,
  repoUrl: "https://github.com/Stormax181iq/parloir-blog",
  demoUrl: null,
  featured: true,
  order: 2,
};

describe("ProjectCard", () => {
  it("renders an editorial row linking to the detail page, with tech as plain text", async () => {
    render(
      <MemoryRouter initialEntries={["/en/projects"]}>
        <ContentProvider locale="en">
          <ProjectCard project={project} index={1} />
        </ContentProvider>
      </MemoryRouter>,
    );
    const link = await screen.findByRole("link", { name: /Parloir blog/ });
    expect(link.getAttribute("href")).toBe("/en/projects/parloir-blog");
    expect(screen.getByText("A personal blog engine.")).toBeInTheDocument();
    // Tech stack is one plain text run, not chips.
    expect(screen.getByText(/TypeScript · React/)).toBeInTheDocument();
    expect(screen.queryByText("TypeScript", { exact: true })).not.toBeInTheDocument();
    expect(screen.getByText("Personal")).toBeInTheDocument();
  });

  it("renders the featured variant with a photo when an image is set", async () => {
    render(
      <MemoryRouter initialEntries={["/en"]}>
        <ContentProvider locale="en">
          <ProjectCard project={{ ...project, image: "https://example.com/p.png" }} featured />
        </ContentProvider>
      </MemoryRouter>,
    );
    const link = await screen.findByRole("link", { name: /Parloir blog/ });
    expect(link.className).toContain("project-feature");
    const img = screen.getByRole("img", { name: "Parloir blog" });
    expect(img.getAttribute("src")).toBe("https://example.com/p.png");
  });
});
