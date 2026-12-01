import { useEffect, useRef, useState } from "react";
import { runTerminalCommand, type TerminalContext } from "@kelianc/shared";
import { useContent } from "../i18n/ContentContext";
import { api, type ProjectSummaryDto } from "../api/client";

/**
 * Small interactive fake terminal (easter egg), opened from the footer hint.
 * Optional and discoverable: every command has an equivalent real page, so
 * it is never the only path to content.
 */
export default function TerminalEgg({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, locale } = useContent();
  const term = t<Record<string, string>>("terminal");
  const [lines, setLines] = useState<string[]>([]);
  const [projects, setProjects] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      api.projects(locale).then((r) => setProjects(r.projects.map((p: ProjectSummaryDto) => p.title))).catch(() => {});
      setLines([term.welcome ?? ""]);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open, locale, term.welcome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const run = (raw: string) => {
    const ctx: TerminalContext = {
      help: term.help ?? "",
      whoami: term.whoami ?? "",
      projects,
      contact: term.contact ?? "",
      unknownCommand: term.unknownCommand ?? "Unknown command: {cmd}",
      cleared: term.cleared ?? "",
    };
    const out = runTerminalCommand(raw, ctx);
    setLines((prev) => (out[0] === ctx.cleared ? [] : [...prev, `$ ${raw}`, ...out]));
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Terminal"
      className="terminal-dialog"
    >
      <div className="terminal-lines" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className="terminal-line">
            {l}
          </div>
        ))}
      </div>
      <form
        className="terminal-form"
        onSubmit={(e) => {
          e.preventDefault();
          const input = inputRef.current;
          if (!input) return;
          run(input.value);
          input.value = "";
        }}
      >
        <label className="visually-hidden" htmlFor="terminal-input">
          Terminal command
        </label>
        <span aria-hidden="true">$</span>
        <input id="terminal-input" ref={inputRef} type="text" autoComplete="off" spellCheck={false} />
      </form>
    </div>
  );
}
