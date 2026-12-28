import { useContent } from "../i18n/ContentContext";
import Timeline from "../components/Timeline";
import CvButton from "../components/CvButton";

interface LanguageItem {
  name: string;
  level: string;
}

export default function About() {
  const { t } = useContent();
  const page = t<{
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    visionTitle: string;
    vision: string[];
    languagesTitle: string;
    languages: LanguageItem[];
    timelineTitle: string;
  }>("about.page");
  return (
    <div className="page">
      <div className="wrap prose">
        <p className="kicker">{page.kicker}</p>
        <h1>{page.title}</h1>
        <p className="lead dropcap">{page.lead}</p>
        {page.paragraphs?.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <h2>{page.visionTitle}</h2>
        {page.vision?.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <div className="cv-line">
          <CvButton />
        </div>
        <h2>{page.languagesTitle}</h2>
        <div className="lang-list">
          {page.languages?.map((l) => (
            <div key={l.name} className="lang-row">
              <strong>{l.name}</strong>
              <span className="lvl">{l.level}</span>
            </div>
          ))}
        </div>
        <h2>{page.timelineTitle}</h2>
        <Timeline />
      </div>
    </div>
  );
}
