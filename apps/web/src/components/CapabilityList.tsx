import { useContent } from "../i18n/ContentContext";

interface Capability {
  title: string;
  detail: string;
}

/**
 * Capability statements backed by real projects, replacing the old
 * self-assessed technology level list. The left column stays sticky while
 * the numbered rows scroll past it.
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
        <div className="sticky-rule" aria-hidden="true" />
      </div>
      <ol className="capability-list">
        {list.map((c, i) => (
          <li key={c.title} className="capability-row">
            <span className="capability-idx" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>{c.title}</h3>
              <p>{c.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
