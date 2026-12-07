import Section from "@/components/Section";
import { experience } from "@/data/resume";

/** Each role with its client engagements as a plain list; the case studies live in Selected work. */
export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      description="Two companies, eight-plus client engagements — spanning ABAP development, SAP BTP automation, and S/4HANA migrations."
    >
      <ol className="space-y-10">
        {experience.map((entry) => (
          <li key={entry.company} className="grid gap-x-6 gap-y-2 sm:grid-cols-[7.5rem_1fr]">
            <p className="tabular pt-1 text-xs font-semibold tracking-wide text-muted uppercase">{entry.period}</p>
            <div>
              <h3 className="font-semibold leading-snug text-foreground">{entry.role}</h3>
              <p className="mt-0.5 text-sm text-muted">
                {entry.company}
                {entry.location && ` · ${entry.location}`}
              </p>
              <ul className="mt-4 space-y-2 border-l border-border pl-4">
                {entry.projects.map((project) => (
                  <li key={project.name} className="text-sm leading-snug">
                    <span className="text-foreground/90">{project.name}</span>
                    <span className="tabular block text-xs text-muted">{project.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
