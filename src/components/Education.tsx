import Section from "@/components/Section";
import { education } from "@/data/resume";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-6">
        {education.map((entry) => (
          <li key={entry.degree} className="grid gap-x-6 gap-y-1 sm:grid-cols-[7.5rem_1fr]">
            <p className="tabular pt-0.5 text-xs font-semibold tracking-wide text-muted uppercase">{entry.period}</p>
            <div>
              <h3 className="font-semibold leading-snug text-foreground">{entry.degree}</h3>
              <p className="mt-1 text-sm text-muted">{entry.school}</p>
              <p className="tabular mt-1 text-sm font-medium text-foreground/80">{entry.score}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
