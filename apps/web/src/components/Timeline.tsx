import { useEffect, useState } from "react";
import { useContent } from "../i18n/ContentContext";
import { api, type TimelineEventDto } from "../api/client";
import type { Locale } from "@kelianc/shared";

const KINDS = ["education", "experience", "certification"] as const;

const MONTHS: Record<Locale, string[]> = {
  fr: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

/** "2022-02" -> "Février 2022" (fr) / "February 2022" (en). */
export function formatMonth(d: string, locale: Locale): string {
  const [y, m] = d.split("-");
  const month = MONTHS[locale]?.[Number(m) - 1];
  return month ? `${month} ${y}` : d;
}

export default function Timeline() {
  const { locale, t } = useContent();
  const labels = t<Record<string, string>>("timeline.labels");
  const [events, setEvents] = useState<TimelineEventDto[]>([]);

  useEffect(() => {
    api.timeline(locale).then((r) => setEvents(r.events)).catch(() => {});
  }, [locale]);

  const formatRange = (e: TimelineEventDto): string => {
    const start = formatMonth(e.startDate, locale);
    if (!e.endDate) return `${start} – ${labels.present ?? "Present"}`;
    // Same month on both ends: show it once.
    if (e.endDate.slice(0, 7) === e.startDate.slice(0, 7)) return start;
    return `${start} – ${formatMonth(e.endDate, locale)}`;
  };

  return (
    <div className="timeline-groups">
      {KINDS.map((kind) => {
        const items = events.filter((e) => e.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} className="timeline-group">
            <h3>{labels[kind] ?? kind}</h3>
            <ol className="timeline">
              {items.map((e) => (
                <li key={e.id} className="timeline-item">
                  <div className="timeline-dot" aria-hidden="true" />
                  <span className="timeline-date">{formatRange(e)}</span>
                  <h4>{e.title}</h4>
                  <p className="timeline-org">{e.organization}</p>
                  <p>{e.description}</p>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
