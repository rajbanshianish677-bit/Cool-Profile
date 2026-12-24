import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "./helpers/FadeIn";

const ProjectSection = () => {
  const pinnedProject = projects.find((p) => p.pinned);
  const otherProjects = projects.filter((p) => p.name !== pinnedProject?.name);
  const sortedOthers = otherProjects; // array order = usefulness priority
  const recentProjects = sortedOthers.slice(0, 3);
  const displayProjects = pinnedProject
    ? [pinnedProject, ...recentProjects]
    : recentProjects.slice(0, 4);
  const newestProjectName = sortedOthers[0]?.name;

  return (
    <section id="projects" className="w-full space-y-6">
      <h2 className="section-title">Projects</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
        {displayProjects.map((project, index) => (
          <FadeIn
            key={project.name}
            delay={index * 0.06}
            yOffset={16}
            duration={0.45}
            className="h-full"
          >
            <ProjectCard
              {...project}
              isNew={!project.pinned && project.name === newestProjectName}
            />
          </FadeIn>
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <Link to="/projects" className="btn-glass">
          View all Projects ({projects.length})
          <ChevronRight
            className="nudge-right"
            size={14}
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
};

export default ProjectSection;
