import { useContent } from "../i18n/ContentContext";

interface BeyondSection {
  id: string;
  kicker: string;
  title: string;
  text: string;
  media?: string | null;
  mediaAlt?: string;
  caption?: string;
}

/** Alternating full-bleed editorial bands, one per pursuit. */
export default function BeyondCode() {
  const { t } = useContent();
  const page = t<{ kicker: string; title: string; intro: string; sections: BeyondSection[] }>("beyond.page");
  return (
    <div>
      <div className="page wrap prose" style={{ paddingBottom: "2rem" }}>
        <p className="kicker">{page.kicker}</p>
        <h1>{page.title}</h1>
        <p className="lead">{page.intro}</p>
      </div>
      {page.sections?.map((s) => (
        <section key={s.id} className="beyond-band">
          <div className="wrap beyond-grid">
            <div className="beyond-media">
              {s.media ? (
                <figure>
                  <div className="photo">
                    <img src={s.media} alt={s.mediaAlt ?? s.title} loading="lazy" />
                  </div>
                  {s.caption && <figcaption>{s.caption}</figcaption>}
                </figure>
              ) : (
                <p className="kicker">{s.kicker}</p>
              )}
            </div>
            <div className="beyond-text">
              <p className="kicker">{s.kicker}</p>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
