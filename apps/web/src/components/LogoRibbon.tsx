import { useContent } from "../i18n/ContentContext";

/** Text wordmarks of the places I have worked or volunteered with. */
export default function LogoRibbon() {
  const { t } = useContent();
  const sections = t<Record<string, string>>("home.sections");
  const logos = t<string[]>("home.logos");
  const list = Array.isArray(logos) ? logos : [];
  return (
    <section className="section" aria-label={sections.ribbonTitle}>
      <div className="wrap">
        <p className="kicker">{sections.ribbonTitle}</p>
        <ul className="ribbon-list">
          {list.map((logo) => (
            <li key={logo} className="ribbon-logo">
              {logo}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
