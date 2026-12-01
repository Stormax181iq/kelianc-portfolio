import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContent } from "../i18n/ContentContext";
import { api, type ProjectSummaryDto } from "../api/client";
import type { GithubRepo } from "@kelianc/shared";
import ProjectCard from "../components/ProjectCard";
import SkillList from "../components/SkillList";
import LogoRibbon from "../components/LogoRibbon";
import CvButton from "../components/CvButton";

export default function Home() {
  const { locale, t } = useContent();
  const hero = t<Record<string, string>>("home.hero");
  const sections = t<Record<string, string>>("home.sections");
  const heroImage = t<{ src: string; alt: string; caption: string }>("home.heroImage");
  const [featured, setFeatured] = useState<ProjectSummaryDto[]>([]);
  const [rest, setRest] = useState<ProjectSummaryDto[]>([]);
  const [repos, setRepos] = useState<GithubRepo[]>([]);

  useEffect(() => {
    api.projects(locale)
      .then((r) => {
        const sorted = [...r.projects].sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);
        const feat = sorted.filter((p) => p.featured).slice(0, 1);
        setFeatured(feat);
        setRest(sorted.filter((p) => !feat.includes(p)).slice(0, 5));
      })
      .catch(() => {});
    api.githubRepos()
      .then((r) => setRepos(r.repos.filter((repo) => repo.name !== "kelianc-portfolio").slice(0, 6)))
      .catch(() => {});
  }, [locale]);

  return (
    <div>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">{hero.kicker}</p>
            <h1>{hero.name}</h1>
            <p className="role">{hero.role}</p>
            <p className="pitch">{hero.pitch}</p>
            <div className="hero-ctas">
              <Link className="text-cta" to={`/${locale}/projects`}>
                {hero.ctaProjects} <FontAwesomeIcon icon="arrow-right" />
              </Link>
              <Link className="text-cta secondary" to={`/${locale}/contact`}>
                {hero.ctaContact}
              </Link>
              <CvButton />
            </div>
          </div>
          {heroImage?.src && (
            <figure className="hero-photo">
              <div className="photo">
                <img src={heroImage.src} alt={heroImage.alt} loading="eager" />
              </div>
              <figcaption>{heroImage.caption}</figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="band" aria-label={sections.featuredTitle}>
        <div className="wrap">
          <div className="band-head">
            <div>
              <p className="kicker">{sections.featuredKicker}</p>
              <h2>{sections.featuredTitle}</h2>
            </div>
            <Link className="text-cta" to={`/${locale}/projects`}>
              {sections.viewAllProjects} <FontAwesomeIcon icon="arrow-right" />
            </Link>
          </div>
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} featured />
          ))}
          {rest.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i + 2} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SkillList />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">{sections.githubKicker}</p>
            <h2>{sections.githubTitle}</h2>
            <p className="muted">{sections.githubSubtitle}</p>
          </div>
          <ul className="repo-list">
            {repos.map((r) => (
              <li key={r.fullName}>
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon="code" aria-hidden="true" />
                  <span className="repo-name">{r.name}</span>
                  <span className="repo-meta">
                    {r.language && <span>{r.language}</span>}
                    <span>
                      <FontAwesomeIcon icon="star" aria-hidden="true" /> {r.stars}
                    </span>
                    <FontAwesomeIcon icon="arrow-up-right-from-square" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LogoRibbon />
    </div>
  );
}
