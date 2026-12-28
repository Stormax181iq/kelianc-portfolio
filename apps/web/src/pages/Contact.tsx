import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContent } from "../i18n/ContentContext";

/**
 * Contact by email only (no form). The address is assembled at runtime from
 * parts and only enters the DOM after the visitor asks for it, so it never
 * appears as plain text in the page source.
 */
const EMAIL_USER = "kelian.chalier";
const EMAIL_DOMAIN = "etu.umontpellier.fr";

export default function Contact() {
  const { t, settings } = useContent();
  const page = t<Record<string, string>>("contact.page");
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = `${EMAIL_USER}@${EMAIL_DOMAIN}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="page">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker">{page.kicker}</p>
          <h1>{page.title}</h1>
          <p className="lead">{page.intro}</p>
          {settings && (
            <div className="social-links">
              <a href={settings.githubUrl} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={["fab", "github"]} /> {page.githubLabel ?? "GitHub"}
              </a>
              <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={["fab", "linkedin-in"]} /> {page.linkedinLabel ?? "LinkedIn"}
              </a>
            </div>
          )}
        </div>
        <div className="email-card">
          {!revealed ? (
            <button type="button" className="btn" onClick={() => setRevealed(true)}>
              <FontAwesomeIcon icon="envelope" /> {page.revealLabel}
            </button>
          ) : (
            <>
              <a className="email-value" href={`mailto:${email}`}>
                {email}
              </a>
              <button type="button" className="text-cta secondary" onClick={copy}>
                <FontAwesomeIcon icon="copy" /> {copied ? page.copiedLabel : page.copyLabel}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
