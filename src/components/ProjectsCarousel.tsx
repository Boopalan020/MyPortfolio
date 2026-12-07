"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { FeaturedProject } from "@/data/resume";

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

/** Start of a "Mon YYYY – …" period as a sortable number (newest first when sorted descending). */
function periodStart(period: string) {
  const [mon, year] = period.split(/\s*[–-]\s*/)[0].trim().split(/\s+/);
  return Number(year) * 12 + (MONTHS[mon.slice(0, 3).toLowerCase()] ?? 0);
}

/** Featured projects as a list of cards, newest first; each opens the full breakdown in a dialog. */
export default function ProjectsCarousel({ projects }: { projects: FeaturedProject[] }) {
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(null);
  const ordered = [...projects].sort((a, b) => periodStart(b.period) - periodStart(a.period));

  return (
    <>
      <ul className="space-y-3">
        {ordered.map((project) => (
          <li key={project.name}>
            <button
              type="button"
              onClick={() => setActiveProject(project)}
              aria-haspopup="dialog"
              className="group -mx-4 grid w-[calc(100%+2rem)] cursor-pointer gap-x-6 gap-y-2 rounded-xl border border-transparent p-4 text-left transition-colors hover:border-border hover:bg-surface sm:grid-cols-[7.5rem_1fr]"
            >
              <span className="tabular pt-0.5 text-xs font-semibold tracking-wide text-muted uppercase">
                {project.period}
              </span>
              <span className="block">
                <span className="flex items-start justify-between gap-3 font-semibold leading-snug text-foreground group-hover:text-accent">
                  {project.name}
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-1 block text-sm text-muted">{project.company}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{project.description}</span>
                <span className="mt-3 block">
                  <Tags tags={project.tags} />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}

function ProjectModal({ project, onClose }: { project: FeaturedProject | null; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previouslyFocused.current = document.activeElement as HTMLElement;
    closeButtonRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="scrim-in fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="dialog-in max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="project-modal-title" className="text-lg font-semibold leading-snug text-foreground">
              {project.name}
            </h3>
            <p className="tabular mt-1 text-sm text-muted">
              {project.company} · {project.period}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-border">
          {project.highlights.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        <div className="mt-5 border-t border-border pt-4">
          <Tags tags={project.tags} />
        </div>
      </div>
    </div>
  );
}
