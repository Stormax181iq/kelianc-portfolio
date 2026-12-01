import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContent } from "../i18n/ContentContext";
import { useTheme } from "../theme/ThemeContext";
import { swapLocaleInPath } from "../i18n/localePath";
import type { Locale } from "@kelianc/shared";

export default function Nav() {
  const { t, locale } = useContent();
  const nav = t<Record<string, string>>("nav");
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const otherLocale: Locale = locale === "en" ? "fr" : "en";

  const links: Array<[string, string]> = [
    [nav.home ?? "Home", ""],
    [nav.about ?? "About", "about"],
    [nav.projects ?? "Projects", "projects"],
    [nav.beyond ?? "Beyond code", "beyond"],
    [nav.learning ?? "Learning portfolio", "learning"],
    [nav.contact ?? "Contact", "contact"],
  ];

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link to={`/${locale}/`} className="brand" onClick={() => setOpen(false)}>
          Kélian<em>.</em>Chalier
        </Link>
        <button
          className="icon-button menu-button"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          <FontAwesomeIcon icon={open ? "xmark" : "bars"} />
        </button>
        <nav aria-label="Main">
          <ul id="nav-links" className={`nav-links${open ? " open" : ""}`}>
            {links.map(([label, path]) => (
              <li key={path}>
                <NavLink
                  to={`/${locale}/${path}`}
                  end={path === ""}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <Link className="lang-toggle" to={swapLocaleInPath(location.pathname, otherLocale)} lang={otherLocale}>
            {otherLocale.toUpperCase()}
          </Link>
          <button className="icon-button" onClick={toggle} aria-label={nav.toggleTheme}>
            <FontAwesomeIcon icon={theme === "light" ? "moon" : "sun"} />
          </button>
        </div>
      </div>
    </header>
  );
}
