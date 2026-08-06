import { ExternalLink } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { certifications } from "@/data/resume";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Verified credentials"
      description="Industry certifications validating hands-on SAP expertise. Click a badge to verify it on Credly."
      tone="blue"
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={i * 0.08}>
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${cert.name} on Credly`}
              className="group relative block aspect-square overflow-hidden rounded-2xl border border-border bg-surface outline-none transition-colors hover:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={cert.badgeImage}
                alt={cert.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {cert.credentialId && (
                <span className="absolute left-2 top-2 rounded-full border border-glass-border bg-glass px-2.5 py-1 font-mono text-[11px] text-foreground shadow-[var(--glass-shadow)] backdrop-blur-md backdrop-saturate-150">
                  {cert.credentialId}
                </span>
              )}
              <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-glass-border bg-glass text-foreground opacity-0 shadow-[var(--glass-shadow)] backdrop-blur-md backdrop-saturate-150 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                <ExternalLink size={13} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
