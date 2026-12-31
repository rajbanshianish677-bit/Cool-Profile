import { LuGithub } from "react-icons/lu";
import { BiLink } from "react-icons/bi";
import TechIcon from "./helpers/TechIcon";
import { DEFAULT_PROJECT_IMAGE, type Project } from "@/data/projects";
import { Link } from "react-router";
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
  const slug = `/projects/${slugify(name)}`;
  const hasSeparateLive = liveLink !== githubLink;

  return (
    <article
      onPointerEnter={() => prefetchRoute(slug)}
      onFocus={() => prefetchRoute(slug)}
      className="project-card group relative flex h-full w-full flex-col gap-2 overflow-hidden p-3"
    >
      <div className="relative overflow-hidden rounded-(--r-thumb) border border-foreground/10 bg-muted/30">
        {pinned && <span className="thumb-pill">Featured</span>}
        {!pinned && isNew && <span className="thumb-pill">New</span>}
        <img
          src={imgSrc || DEFAULT_PROJECT_IMAGE}
          alt={name}
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (e.currentTarget.src.endsWith(DEFAULT_PROJECT_IMAGE)) return;
            e.currentTarget.src = DEFAULT_PROJECT_IMAGE;
          }}
          className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-3 px-1.5">
        <h3 className="flex items-center gap-2 text-[17px] font-medium tracking-tight">
          {pinned && (
            <Pin
              size={15}
              className="shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          )}
          <Link
            to={slug}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.5] text-muted-foreground">
          {description}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 px-1.5">
        {techStack.map((tech) => (
          <TechIcon key={tech.name} item={tech} className="h-5 w-5" showLabel />
        ))}
      </div>

      <div className="mt-auto pt-3">
        <div className="h-px w-full bg-foreground/10" />

        <div className="relative z-10 flex items-center justify-between px-1.5 pb-1 pt-1 text-xs">
          {hasSeparateLive ? (
            <a
              href={liveLink}
              target="_blank"
              rel="noreferrer"
              className="-m-1 flex min-h-11 items-center gap-1.5 p-1 text-muted-foreground transition-colors duration-180 hover:text-foreground sm:min-h-6"
            >
              <BiLink className="h-4 w-4" aria-hidden="true" />
              Live
            </a>
          ) : (
            <span />
          )}
          <a
            href={githubLink}
            target="_blank"
            rel="noreferrer"
            className="-m-1 flex min-h-11 items-center gap-1.5 p-1 text-muted-foreground transition-colors duration-180 hover:text-foreground sm:min-h-6"
          >
            <LuGithub className="h-4 w-4" aria-hidden="true" />
            Github
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
