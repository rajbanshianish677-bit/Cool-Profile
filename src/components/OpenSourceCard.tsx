import { Link } from "react-router";
import type { OpenSourceProject } from "@/data/opensource";
import { GitPullRequest, CircleDot, ArrowUpRight } from "lucide-react";

const Divider = () => (
  <span className="h-3 w-px bg-white/15" aria-hidden="true" />
);

const OpenSourceCard = ({ project }: { project: OpenSourceProject }) => {
  const prs = project.prs.length;
  const issues = project.issues.length;

  return (
    <Link
      to={`/opensource/${project.slug}`}
      className="glass group flex items-center gap-4 p-4 transition-colors duration-250 hover:border-(--glass-border-hover)"
    >
      {/* Logo tile */}
      <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-white/10 bg-card p-2">
        <img
          src={project.logoLight}
          alt={project.name}
          width={72}
          height={72}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain dark:hidden"
        />
        <img
          src={project.logoDark}
          alt={project.name}
          width={72}
          height={72}
          loading="lazy"
          decoding="async"
          className="hidden h-full w-full object-contain dark:block"
        />
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-base font-normal tracking-tight text-foreground">
            {project.name}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-transform duration-250 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-foreground" />
        </div>
        <p className="mt-0.5 line-clamp-1 text-[13px] leading-snug text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground/80">
          <span className="flex items-center gap-1">
            <GitPullRequest className="h-3 w-3" />
            {prs} PR{prs !== 1 ? "s" : ""}
          </span>
          <Divider />
          <span className="flex items-center gap-1">
            <CircleDot className="h-3 w-3" />
            {issues} Issue{issues !== 1 ? "s" : ""}
          </span>
          <Divider />
          <span>{prs + issues} Contributions</span>
        </div>
      </div>
    </Link>
  );
};

export default OpenSourceCard;
