import { projects } from "@/features/projects/projects";
import ProjectPreviewCard from "./project-preview-card";
import SectionHeader from "./section-header";
import Wrapper from "@/components/wrapper";

const featuredProjects = projects.slice(0, 3);

export default function TopProjects() {
  return (
    <section>
      <Wrapper>
        <SectionHeader subtitle="Our Work" title="Recent Projects" />
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectPreviewCard key={project.id} project={project} />
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
