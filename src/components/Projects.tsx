import Section from "@/components/Section";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import { featuredProjects } from "@/data/resume";

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Selected work"
      description="Engagements where I owned the technical design end-to-end. Open any one for the full breakdown."
    >
      <ProjectsCarousel projects={featuredProjects} />
    </Section>
  );
}
