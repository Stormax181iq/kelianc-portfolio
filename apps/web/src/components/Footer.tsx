import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContent } from "../i18n/ContentContext";

export default function Footer() {
  const { t, settings } = useContent();
  const footer = t<Record<string, string>>("footer");
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>{footer.rights?.replace("{year}", String(year))}</p>
        <div className="social-links">
          {settings && (
            <>
              <a href={settings.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={footer.githubLabel ?? "GitHub"}>
                <FontAwesomeIcon icon={["fab", "github"]} />
              </a>
              <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={footer.linkedinLabel ?? "LinkedIn"}>
                <FontAwesomeIcon icon={["fab", "linkedin-in"]} />
              </a>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
