import { Link } from "react-router-dom";
import { useContent } from "../i18n/ContentContext";

/**
 * Semester 4 « portfolio d'apprentissage » shell. The content is written
 * during Semester 4; the route and its admin editing already exist.
 */
export default function LearningPortfolio() {
  const { locale, t } = useContent();
  const page = t<Record<string, string>>("learning.page");
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">{page.kicker}</p>
        <h1>{page.title}</h1>
        <p className="lead">{page.intro}</p>
        <p>
          <Link className="back-link" to={`/${locale}/`}>
            ← {page.backHome}
          </Link>
        </p>
      </div>
    </div>
  );
}
