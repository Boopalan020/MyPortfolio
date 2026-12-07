import Section from "@/components/Section";
import { skills } from "@/data/resume";

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      description="A cross-section of ABAP, SAP BTP, and frontend technologies I use to design, build, and ship enterprise solutions."
    >
      <dl className="space-y-6">
        {skills.map((group) => (
          <div key={group.category}>
            <dt className="text-sm font-semibold text-foreground">{group.category}</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
