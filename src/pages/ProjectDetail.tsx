import { projects } from "@/data/projects";
import { ChevronLeft } from "lucide-react";
import { LuGithub } from "react-icons/lu";
import { BiLink } from "react-icons/bi";
import TechIcon from "@/components/helpers/TechIcon";
import { useNavigate, useParams } from "react-router";
import { FadeIn } from "@/components/helpers/FadeIn";
import { slugify } from "@/lib/slug";

const h2 = "mb-4 text-[19px] font-normal tracking-tight";

const ProjectDetail = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  const project = projects.find((p) => slugify(p.name) === slug);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center text-xl text-muted-foreground">
        Project not found
      </div>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-16 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/projects")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} /> Back to Projects
        </button>
      </FadeIn>
      <div className="flex flex-col gap-8">
        <FadeIn delay={0.1}>
          <h1 className="text-[28px] font-normal tracking-tight sm:text-[32px]">
            {project.name}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="flex flex-wrap gap-3">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              className="btn-glass"
            >
              <LuGithub className="h-4 w-4" />
              View Source
            </a>
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <BiLink className="h-4 w-4" />
              Live Demo
            </a>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <img
            className="aspect-video w-full rounded-[14px] border border-white/10 object-cover"
            src={project.imgSrc}
            alt={project.name}
            width={640}
            height={360}
            loading="lazy"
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
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.about}
          </p>
        </FadeIn>
        <FadeIn delay={0.35}>
          <h2 className={h2}>Key Features</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-white/30">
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
