import { ReactNode } from "react";
import { Tone } from "@/data/tones";

interface SectionProps {
  id: string;
  /** Kept for data compatibility; not rendered. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Kept for API compatibility; every section uses the one accent. */
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

/** A content section in the right-hand column. On mobile its heading sticks while you scroll it. */
export default function Section({ id, title, description, children, className }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 pt-16 first:pt-4 lg:scroll-mt-24 lg:pt-24 lg:first:pt-0 ${className ?? ""}`}
    >
      <div className="sticky top-14 z-10 -mx-6 mb-6 bg-background px-6 py-4 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0">
        <h2 id={headingId} className="text-sm font-bold tracking-widest text-foreground uppercase lg:normal-case lg:tracking-tight lg:text-xl">
          {title}
        </h2>
      </div>
      {description && <p className="-mt-2 mb-8 max-w-prose leading-relaxed text-muted">{description}</p>}
      {children}
    </section>
  );
}
