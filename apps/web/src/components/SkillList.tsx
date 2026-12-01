import { useContent } from "../i18n/ContentContext";

interface SkillItem {
  name: string;
  level: "learning" | "intermediate" | "solid" | "advanced";
  levelLabel: string;
}

const LEVEL_WIDTH: Record<SkillItem["level"], string> = {
  learning: "25%",
  intermediate: "50%",
  solid: "75%",
  advanced: "100%",
};

export default function SkillList() {
  const { t } = useContent();
  const sections = t<Record<string, string>>("home.sections");
  const skills = t<SkillItem[]>("skills");
  const list = Array.isArray(skills) ? skills : [];
  return (
    <div className="split">
      <div className="sticky">
        <p className="kicker">{sections.skillsKicker}</p>
        <h2>{sections.skillsTitle}</h2>
        <p className="muted">{sections.skillsSubtitle}</p>
      </div>
      <ul className="skill-list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {list.map((s) => (
          <li key={s.name} className="skill-row">
            <span className="skill-name">{s.name}</span>
            <span className="skill-level">
              <span className="meter" aria-hidden="true">
                <i style={{ width: LEVEL_WIDTH[s.level] ?? "50%" }} />
              </span>
              <span className="level-label">{s.levelLabel}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
