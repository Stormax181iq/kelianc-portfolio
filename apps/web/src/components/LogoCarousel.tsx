import { useContent } from "../i18n/ContentContext";

interface LogoItem {
  name: string;
  url: string;
  logo: string;
}

/**
 * Auto-scrolling carousel of the organisations I have worked or studied
 * with. Each item links to the organisation's website. The track is
 * duplicated for a seamless loop; the duplicate is hidden from assistive
 * technology and removed from the tab order. Pauses on hover and keyboard
 * focus, and becomes a manually scrollable row under reduced-motion.
 */
export default function LogoCarousel() {
  const { t } = useContent();
  const sections = t<Record<string, string>>("home.sections");
  const logos = t<LogoItem[]>("home.logos");
  const list = Array.isArray(logos) ? logos.filter((l) => l && l.name && l.url && l.logo) : [];
  if (list.length === 0) return null;

  const row = (duplicate: boolean) => (
    <ul className="logo-track" aria-hidden={duplicate || undefined}>
      {list.map((item) => (
        <li key={item.name}>
          <a
            className="logo-item"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : 0}
          >
            <span className="logo-tile">
              <img src={item.logo} alt="" />
            </span>
            <span className="logo-name">{item.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="section logo-section" aria-label={sections.ribbonTitle}>
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">{sections.ribbonTitle}</p>
          {sections.ribbonSubtitle && <p className="muted">{sections.ribbonSubtitle}</p>}
        </div>
      </div>
      <div className="logo-carousel">
        <div className="logo-track-wrap">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
