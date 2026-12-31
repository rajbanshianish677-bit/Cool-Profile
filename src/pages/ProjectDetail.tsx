import { DEFAULT_PROJECT_IMAGE, projects } from "@/data/projects";
import { ChevronLeft } from "lucide-react";
import { LuGithub } from "react-icons/lu";
import { BiLink } from "react-icons/bi";
import TechIcon from "@/components/helpers/TechIcon";
import { Link, useParams } from "react-router";
import { FadeIn } from "@/components/helpers/FadeIn";
import { slugify } from "@/lib/slug";
import StatusPage from "./StatusPage";

const h2 = "mb-4 text-[19px] font-normal tracking-tight";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => slugify(p.name) === slug);

  if (!project) {
    return <StatusPage status={404} />;
  }

  const hasSeparateLive = project.liveLink !== project.githubLink;

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-16 pt-28"
    >
      <FadeIn yOffset={10} duration={0.4}>
        <Link
          to="/projects"
          className="nav-link -ml-3 flex min-h-11 w-fit items-center gap-2 sm:min-h-0"
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" /> Back
          to Projects
        </Link>
      </FadeIn>
      <div className="flex flex-col gap-8">
        <FadeIn delay={0.1}>
          <h1 className="text-[clamp(1.75rem,3.5vw,2rem)] font-normal tracking-tight text-balance">
            {project.name}
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {project.description}
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="flex flex-wrap gap-3">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              className="btn-glass min-h-11 sm:min-h-0"
            >
              <LuGithub className="h-4 w-4" aria-hidden="true" />
              View Source
            </a>
            {hasSeparateLive && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="btn-primary min-h-11 sm:min-h-0"
              >
                <BiLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <img
            className="aspect-video w-full rounded-[14px] border border-foreground/10 object-cover"
            src={project.imgSrc || DEFAULT_PROJECT_IMAGE}
            alt={project.name}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              if (e.currentTarget.src.endsWith(DEFAULT_PROJECT_IMAGE)) return;
              e.currentTarget.src = DEFAULT_PROJECT_IMAGE;
            }}
          />
        </FadeIn>
        <FadeIn delay={0.25}>
          <h2 className={h2}>Technologies Used</h2>
          <div className="flex flex-wrap items-center gap-2">
            {project.techStack.map((tech) => (
              <span key={tech.name} className="tech-pill">
                <TechIcon item={tech} className="h-4 w-4" />
                {tech.name}
              </span>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.3}>
          <h2 className={h2}>About the Project</h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground">
            {project.about}
          </p>
        </FadeIn>
        <FadeIn delay={0.35}>
          <h2 className={h2}>Key Features</h2>
          <ul className="max-w-[65ch] list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-muted-foreground/60">
            {project.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </main>
  );
};

export default ProjectDetail;
