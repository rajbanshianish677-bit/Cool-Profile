import { LuGithub } from "react-icons/lu";
import { BiLink } from "react-icons/bi";

const pill =
  "rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] leading-none text-muted-foreground";

const ComingSoonCard = () => {
  return (
    <div className="glass flex w-full flex-col gap-2 overflow-hidden p-3 opacity-70">
      <div className="flex aspect-video w-full items-center justify-center rounded-[14px] border border-white/10 bg-white/[0.03]">
        <span className="text-base text-muted-foreground">Coming Soon</span>
      </div>

      <div className="mt-3 px-1.5">
        <div className="text-[17px] font-medium tracking-tight">
          Project Unknown
        </div>
        <p className="mt-1 line-clamp-2 text-[13px] leading-[1.5] text-muted-foreground">
          Something awesome is currently being built. Exploring new ideas and
          technologies. Stay tuned for updates.
        </p>
      </div>

      <div className="mt-3 flex items-center gap-2 px-1.5">
        {["Tech", "Stack", "Hidden"].map((label) => (
          <span key={label} className={pill}>
            {label}
          </span>
        ))}
      </div>

      <div className="mt-3 h-px w-full bg-white/10" />

      <div className="flex items-center justify-between px-1.5 pb-1 pt-1 text-xs">
        <div className="flex cursor-not-allowed items-center gap-1.5 text-muted-foreground/50">
          <BiLink className="h-4 w-4" />
          Live
        </div>
        <div className="flex cursor-not-allowed items-center gap-1.5 text-muted-foreground/50">
          <LuGithub className="h-4 w-4" />
          Github
        </div>
      </div>
    </div>
  );
};

export default ComingSoonCard;

export const ComingSoonCardWide = () => {
  return (
    <div className="glass col-span-1 flex w-full flex-col gap-3 overflow-hidden p-5 opacity-70 sm:col-span-2">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[17px] font-medium tracking-tight text-foreground">
            Project Unknown
          </span>
          <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
            Something awesome is currently being built. Exploring new ideas and
            technologies. Stay tuned for updates.
          </p>
        </div>
        <div className="mt-0.5 flex shrink-0 items-center gap-3">
          <BiLink className="h-4 w-4 cursor-not-allowed text-muted-foreground/50" />
          <LuGithub className="h-4 w-4 cursor-not-allowed text-muted-foreground/50" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {["Tech", "Stack", "Hidden"].map((label) => (
          <span key={label} className={pill}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};
