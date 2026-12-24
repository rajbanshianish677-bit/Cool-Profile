import ProjectCard from "@/components/ProjectCard";
import ComingSoonCard, {
  ComingSoonCardWide,
} from "@/components/ComingSoonCard";
import { projects } from "@/data/projects";
import { Link } from "react-router";
import { ChevronLeft } from "lucide-react";
import { FadeIn } from "@/components/helpers/FadeIn";

const Projects = () => {
  const isEven = projects.length % 2 === 0;

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-12 pt-28"
    >
      <FadeIn yOffset={10} duration={0.4}>
        <Link
          to="/"
          className="nav-link -ml-3 flex min-h-11 w-fit items-center gap-2 sm:min-h-0"
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" /> Back
          to Home
        </Link>
      </FadeIn>
      <FadeIn
        delay={0.1}
        yOffset={15}
        duration={0.5}
        className="flex flex-col gap-2"
      >
        <h1 className="text-[clamp(1.625rem,3vw,2rem)] font-normal tracking-tight text-balance">
          All Projects
        </h1>
        <p className="max-w-[65ch] text-base text-muted-foreground">
          Selected projects &mdash; feel free to explore or fork them.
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
