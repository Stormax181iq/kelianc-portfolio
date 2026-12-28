# Public files

Place the downloadable CV PDF here: `cv-fr.pdf` (French). An English version
can be added later as `cv-en.pdf` and wired in the admin settings
(`cvEn` / `cvFr`). The site settings currently point both locales at
`/files/cv-fr.pdf`.

**These PDFs are gitignored and never pushed to GitHub** (see `.gitignore`).
Kélian manages them directly: edit or replace `cv-fr.pdf` locally, and upload
the file to the host's `files/` directory when deploying.

Privacy decision recorded 2026-12-28: Kélian explicitly approved publishing
the CV PDF as-is (it contains his phone, email and address) for the PPP
portfolio. This overrides the earlier "redacted PDF only" rule; the contact
page still never shows the email address as plain text.
