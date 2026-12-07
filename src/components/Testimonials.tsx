import { ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";
import { testimonials } from "@/data/resume";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section
      id="testimonials"
      title="Testimonials"
      description="Recommendations from people I've worked alongside, shared on LinkedIn."
    >
      <ul className="space-y-4">
        {testimonials.map((t, i) => (
          <li key={`${t.name}-${i}`}>
            <figure className="rounded-xl border border-border p-6">
              <blockquote className="leading-relaxed text-foreground/90">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-5 flex flex-col items-start">
                <span>
                  <span className="block font-semibold text-foreground">{t.name}</span>
                  <span className="block text-sm text-muted">
                    {t.title} · {t.company}
                  </span>
                </span>
                {t.sourceUrl && (
                  <a
                    href={t.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent"
                  >
                    Read on LinkedIn
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
