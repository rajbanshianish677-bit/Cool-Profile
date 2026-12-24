import ProjectCard from "@/components/ProjectCard";
import ComingSoonCard, {
  ComingSoonCardWide,
} from "@/components/ComingSoonCard";
import { projects } from "@/data/projects";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { FadeIn } from "@/components/helpers/FadeIn";

const Projects = () => {
  const navigate = useNavigate();
  const isEven = projects.length % 2 === 0;

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-12 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} /> Back to Home
        </button>
      </FadeIn>
      <FadeIn
        delay={0.1}
        yOffset={15}
        duration={0.5}
        className="flex flex-col gap-2"
      >
        <h1 className="text-[26px] font-normal tracking-tight">All Projects</h1>
        <p className="text-sm text-muted-foreground">
          These are some of my projects feel free to fork it.
        </p>
      </FadeIn>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
        {projects.map((project, idx) => (
          <FadeIn key={project.name} delay={0.15 + idx * 0.05} yOffset={20}>
            <ProjectCard {...project} />
          </FadeIn>
        ))}
        {isEven ? (
          <FadeIn
            delay={0.15 + projects.length * 0.05}
            yOffset={20}
            className="col-span-1 sm:col-span-2"
          >
            <ComingSoonCardWide />
          </FadeIn>
        ) : (
          <FadeIn delay={0.15 + projects.length * 0.05} yOffset={20}>
            <ComingSoonCard />
          </FadeIn>
        )}
      </div>
    </main>
  );
};

export default Projects;
