import { useContent } from "../i18n/ContentContext";

interface Capability {
  title: string;
  detail: string;
}

/**
 * Capability statements backed by real projects, replacing the old
 * self-assessed technology level list.
 */
export default function CapabilityList() {
  const { t } = useContent();
  const sections = t<Record<string, string>>("home.sections");
  const caps = t<Capability[]>("capabilities");
  const list = Array.isArray(caps) ? caps : [];
  return (
    <div className="split">
      <div className="sticky">
        <p className="kicker">{sections.skillsKicker}</p>
        <h2>{sections.skillsTitle}</h2>
        <p className="muted">{sections.skillsSubtitle}</p>
      </div>
      <ul className="capability-list">
        {list.map((c) => (
          <li key={c.title} className="capability-row">
            <h3>{c.title}</h3>
            <p>{c.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
