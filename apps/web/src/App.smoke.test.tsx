import { describe, expect, it, beforeAll } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

// jsdom lacks matchMedia (used by the theme provider).
beforeAll(() => {
  window.matchMedia = ((q: string) => ({
    matches: false,
    media: q,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

const content = {
  meta: { title: "Test", description: "Test portfolio" },
  nav: {
    home: "Home", about: "About", projects: "Projects", beyond: "Beyond code",
    learning: "Learning", contact: "Contact",
    skipToContent: "Skip to content", openMenu: "Open menu", closeMenu: "Close menu",
    toggleTheme: "Toggle dark mode",
  },
  "home.hero": {
    kicker: "BUT Informatique",
    name: "Kélian Chalier",
    role: "Student",
    pitch: "Pitch",
    ctaProjects: "Projects",
    ctaContact: "Contact",
  },
  "home.heroCaption": "A world to build (haiku caption)",
  "home.quiJeSuis": { title: "Who I am", text: "Text", linkLabel: "About page" },
  "home.sections": {
    featuredKicker: "Selected work", featuredTitle: "Featured", viewAllProjects: "All projects",
    skillsKicker: "Capabilities", skillsTitle: "What I can do", skillsSubtitle: "Sub",
    githubKicker: "Open source", githubTitle: "GitHub", githubSubtitle: "Sub",
    ribbonTitle: "Places", ribbonSubtitle: "Sub", cvDownload: "Download CV", cvUnavailable: "CV soon",
  },
  "home.logos": [
    { name: "PEL", url: "https://pelhq.eu", logo: "/logos/pel.png" },
    { name: "Decathlon", url: "https://www.decathlon.fr", logo: "/logos/decathlon.png" },
  ],
  capabilities: [{ title: "Building complete applications", detail: "Detail" }],
  "projects.page": {
    kicker: "Projects", title: "Projects", subtitle: "Sub", filterLabel: "Filter",
    filterAll: "All", filterAcademic: "Academic", filterPersonal: "Personal", filterProfessional: "Professional",
    empty: "None", readMore: "Read more", notFound: "Not found", backToProjects: "Back",
    viewRepo: "Repository", viewDemo: "Demo", techLabel: "Technologies",
    contextTitle: "Context", methodsTitle: "What I did", resultsTitle: "Results",
    contributionTitle: "Contribution", reuseTitle: "What I will reuse", traceTitle: "References",
  },
  "about.page": {
    kicker: "About", title: "About", lead: "Lead", paragraphs: ["P1"],
    visionTitle: "Vision", vision: ["V1"], languagesTitle: "Languages",
    languages: [{ name: "English", level: "C1" }], timelineTitle: "Parcours",
  },
  "beyond.page": {
    kicker: "Beyond", title: "Beyond code", intro: "Intro",
    sections: [
      { id: "singing", kicker: "K", title: "Singing", text: "Text", media: "https://example.com/s.jpg", mediaAlt: "Mic", caption: "Cap", link: null },
      { id: "pel", kicker: "K2", title: "PEL", text: "Text2", media: null, link: { label: "PEL website", url: "https://pelhq.eu" } },
    ],
  },
  "contact.page": {
    kicker: "Contact", title: "Contact me", intro: "Intro",
    revealLabel: "Show my email address", copyLabel: "Copy address", copiedLabel: "Copied",
    githubLabel: "GitHub", linkedinLabel: "LinkedIn",
  },
  "learning.page": { kicker: "S4", title: "Learning", intro: "Intro", backHome: "Home" },
  footer: {
    rights: "Rights {year}", githubLabel: "GitHub", linkedinLabel: "LinkedIn",
  },
  errors: { notFoundTitle: "Not found", notFoundText: "This page does not exist.", backHome: "Back home" },
  "timeline.labels": { education: "Education", experience: "Experience", certification: "Certifications", present: "Present" },
};

const projects = {
  locale: "en",
  projects: [
    { slug: "demo", category: "personal", title: "Demo", summary: "A demo", tech: ["TypeScript"], image: null, repoUrl: null, demoUrl: null, featured: true, order: 1 },
  ],
};

const projectDetail = {
  locale: "en",
  project: { ...projects.projects[0], context: "C", methods: "M", results: "R", skills: [], contribution: null, reuse: null, trace: null },
};

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (url: string | URL | Request) => {
  const u = String(url);
  const json = (body: unknown) => new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } });
  if (u.includes("/api/content")) return json({ locale: "en", content });
  if (u.includes("/api/settings")) return json({ siteTitle: "T", githubUsername: "u", githubUrl: "https://github.com/u", linkedinUrl: "https://linkedin.com/in/u", learningPortfolioPublished: false, cvEn: null, cvFr: null });
  if (u.includes("/api/projects/demo")) return json(projectDetail);
  if (u.includes("/api/projects")) return json(projects);
  if (u.includes("/api/timeline")) return json({ locale: "en", events: [] });
  if (u.includes("/api/github/repos")) return json({ source: "fallback", fetchedAt: null, repos: [] });
  return originalFetch(url);
}) as typeof fetch;

async function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  await waitFor(() => expect(document.querySelector("#main")).not.toBeNull(), { timeout: 5000 });
  await waitFor(() => expect(document.querySelector("#main")!.textContent!.length).toBeGreaterThan(10), { timeout: 5000 });
}

describe("App smoke (all routes render without crashing)", () => {
  it("renders home at /en", async () => {
    await renderAt("/en");
    expect((await screen.findAllByText("Kélian Chalier")).length).toBeGreaterThan(0);
  });

  it("renders home at /fr", async () => {
    await renderAt("/fr");
  });

  it("renders the hero artwork as an accessible image", async () => {
    await renderAt("/en");
    expect(await screen.findByRole("img", { name: /A world to build/i })).toBeInTheDocument();
  });

  it.each([
    "/en/about",
    "/en/projects",
    "/en/projects/demo",
    "/en/beyond",
    "/en/learning",
    "/en/contact",
    "/en/nope",
  ])("renders %s without crashing", async (path) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() => expect(document.querySelector("#main")!.textContent!.length).toBeGreaterThan(5), { timeout: 8000 });
    cleanup();
  }, 10000);
});
