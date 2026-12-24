import { LuGithub } from "react-icons/lu";
import { BiLink } from "react-icons/bi";
import TechIcon from "./helpers/TechIcon";
import type { Project } from "@/data/projects";
import { useNavigate } from "react-router";
import { Pin } from "lucide-react";
import { slugify } from "@/lib/slug";
import { prefetchRoute } from "@/lib/prefetch";

const ProjectCard = ({
  name,
  imgSrc,
  description,
  techStack,
  liveLink,
  githubLink,
  pinned,
  isNew,
}: Project & { isNew?: boolean }) => {
  const navigate = useNavigate();
  const slug = `/projects/${slugify(name)}`;

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={() => navigate(slug)}
      onPointerEnter={() => prefetchRoute(slug)}
      onFocus={() => prefetchRoute(slug)}
      onKeyDown={(e) => e.key === "Enter" && navigate(slug)}
      className="project-card group flex h-full w-full cursor-pointer flex-col gap-2 overflow-hidden p-3"
    >
      <div className="relative overflow-hidden rounded-[14px] border border-white/10 bg-muted/30">
        {pinned && <span className="thumb-pill">Featured</span>}
        {!pinned && isNew && <span className="thumb-pill">New</span>}
        <img
          src={imgSrc}
          alt={name}
          width={640}
          height={360}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-3 px-1.5">
        <div className="flex items-center gap-2 text-[17px] font-medium tracking-tight">
          {pinned && <Pin size={15} className="shrink-0 text-[#c6c6c6]" />}
          <span>{name}</span>
        </div>
        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.5] text-muted-foreground">
          {description}
        </p>
      </div>

      <div className="mt-3 flex items-center gap-4 px-1.5">
        {techStack.map((tech) => (
          <TechIcon key={tech.name} item={tech} className="h-5 w-5" showLabel />
        ))}
      </div>

      <div className="mt-3 h-px w-full bg-white/10" />

      <div className="flex items-center justify-between px-1.5 pb-1 pt-1 text-xs">
        <a
          href={liveLink}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="-m-1 flex min-h-6 items-center gap-1.5 p-1 text-muted-foreground transition-colors duration-180 hover:text-foreground"
        >
          <BiLink className="h-4 w-4" />
          Live
        </a>
        <a
          href={githubLink}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="-m-1 flex min-h-6 items-center gap-1.5 p-1 text-muted-foreground transition-colors duration-180 hover:text-foreground"
        >
          <LuGithub className="h-4 w-4" />
          Github
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
