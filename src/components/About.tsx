import Section from "@/components/Section";
import { summary } from "@/data/resume";

export default function About() {
  return (
    <Section id="about" title="About">
      <p className="leading-relaxed text-muted">{summary}</p>
    </Section>
  );
}
