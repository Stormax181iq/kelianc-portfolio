import type { ReactNode } from "react";

/**
 * Renders plain text, turning http(s) URLs into real hyperlinks.
 * No HTML injection: everything stays text except the anchors we create.
 */
const URL_RE = /https?:\/\/[^\s<>()]+/g;
const TRAILING_RE = /[.,;:!?]\]*$/;

export default function LinkifiedText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  URL_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = URL_RE.exec(text)) !== null) {
    let url = m[0];
    let trail = "";
    const t = url.match(TRAILING_RE);
    if (t) {
      trail = t[0];
      url = url.slice(0, url.length - trail.length);
    }
    if (m.index > last) nodes.push(text.slice(last, m.index));
    nodes.push(
      <a key={key++} href={url} target="_blank" rel="noopener noreferrer">
        {url}
      </a>,
    );
    if (trail) nodes.push(trail);
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
