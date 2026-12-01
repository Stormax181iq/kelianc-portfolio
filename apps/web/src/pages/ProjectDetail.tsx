import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContent } from "../i18n/ContentContext";
import { api, type ProjectDetailDto } from "../api/client";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { locale, t } = useContent();
  const page = t<Record<string, string>>("projects.page");
  const [project, setProject] = useState<ProjectDetailDto | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!slug) return;
    api
      .project(slug, locale)
      .then((r) => setProject(r.project))
      .catch(() => setMissing(true));
  }, [slug, locale]);

  if (missing) {
    return (
      <div className="page">
        <div className="wrap prose">
          <h1>{page.notFound}</h1>
          <p>
            <Link className="back-link" to={`/${locale}/projects`}>
              ← {page.backToProjects}
            </Link>
          </p>
        </div>
      </div>
    );
  }
  if (!project) return <div className="wrap loading-block">…</div>;

  const catLabel =
    page[`filter${project.category.charAt(0).toUpperCase()}${project.category.slice(1)}`] ?? project.category;

  return (
    <div className="page">
      <div className="wrap">
        <p>
          <Link className="back-link" to={`/${locale}/projects`}>
            ← {page.backToProjects}
          </Link>
        </p>
        <header className="detail-head">
          <p className="kicker">{catLabel}</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
        </header>
        <div className="detail-meta">
          <div className="block">
            <p className="label">{page.techLabel ?? "Stack"}</p>
            <p className="value">{project.tech.join(" · ")}</p>
          </div>
          {project.repoUrl && (
            <div className="block">
              <p className="label">{page.viewRepo}</p>
              <p className="value">
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon="arrow-up-right-from-square" /> {project.repoUrl.replace(/^https?:\/\//, "")}
                </a>
              </p>
            </div>
          )}
          {project.demoUrl && (
            <div className="block">
              <p className="label">{page.viewDemo}</p>
              <p className="value">
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon="arrow-up-right-from-square" /> {project.demoUrl.replace(/^https?:\/\//, "")}
                </a>
              </p>
            </div>
          )}
        </div>

        <div className="detail-body prose">
          <h2>{page.contextTitle}</h2>
          <p>{project.context}</p>
          <h2>{page.methodsTitle}</h2>
          <p>{project.methods}</p>
          <h2>{page.resultsTitle}</h2>
          <p>{project.results}</p>
          <h2>{page.skillsTitle}</h2>
          <ul className="skill-inline">
            {project.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {project.contribution && (
            <>
              <h2>{page.contributionTitle}</h2>
              <p>{project.contribution}</p>
            </>
          )}
          {project.trace && (
            <>
              <h2>{page.traceTitle}</h2>
              {project.trace.mediaPath ? (
                <figure className="trace">
                  <img src={project.trace.mediaPath} alt={project.trace.caption} loading="lazy" />
                  <figcaption>{project.trace.caption}</figcaption>
                </figure>
              ) : (
                <p className="muted">{project.trace.caption}</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
