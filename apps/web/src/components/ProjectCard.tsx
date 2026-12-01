import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContent } from "../i18n/ContentContext";
import type { ProjectSummaryDto } from "../api/client";

interface Props {
  project: ProjectSummaryDto;
  index?: number;
  featured?: boolean;
}

const categoryLabelKey = (cat: string) =>
  `filter${cat.charAt(0).toUpperCase()}${cat.slice(1)}` as "filterAcademic" | "filterPersonal" | "filterProfessional";

/** Editorial row in the project index. The featured variant leads with a photo. */
export default function ProjectCard({ project, index, featured }: Props) {
  const { locale, t } = useContent();
  const page = t<Record<string, string>>("projects.page");
  const catLabel = page[categoryLabelKey(project.category)] ?? project.category;
  const tech = project.tech.join(" · ");

  if (featured) {
    return (
      <Link to={`/${locale}/projects/${project.slug}`} className="project-feature">
        {project.image && (
          <div className="photo">
            <img src={project.image} alt={project.title} loading="lazy" />
          </div>
        )}
        <div>
          <p className="meta-line">
            <span className="cat">{catLabel}</span>
            {tech && <><span className="sep">/</span>{tech}</>}
          </p>
          <h3>{project.title}</h3>
          <p className="summary">{project.summary}</p>
          <p className="meta-line">
            {page.readMore} <FontAwesomeIcon icon="arrow-right" />
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/${locale}/projects/${project.slug}`} className="project-row">
      <span className="idx">{String(index ?? 0).padStart(2, "0")}</span>
      <span>
        <h3>{project.title}</h3>
        <p className="summary">{project.summary}</p>
        <p className="meta-line">
          <span className="cat">{catLabel}</span>
          {tech && <><span className="sep">/</span>{tech}</>}
        </p>
      </span>
      <FontAwesomeIcon icon="arrow-right" className="row-arrow" aria-hidden="true" />
    </Link>
  );
}
