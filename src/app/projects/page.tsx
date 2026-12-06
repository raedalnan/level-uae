import ProjectsGallery from '@/features/projects/projects-gallery';
import { projects } from '@/features/projects/projects';

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">
          Our Work
        </span>
        <h1 className="mt-2 text-4xl font-serif font-bold text-navy sm:text-5xl">
          Recent Projects
        </h1>
      </div>
      <ProjectsGallery projects={projects} />
    </div>
  );
}
