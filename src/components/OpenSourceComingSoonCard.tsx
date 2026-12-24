const pill =
  "rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] leading-none text-muted-foreground";

export const OpenSourceComingSoonCard = () => {
  return (
    <div className="glass flex items-center gap-4 p-4 opacity-70">
      <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[14px] border border-white/10 bg-white/[0.03] p-2 text-center text-[11px] leading-snug text-muted-foreground">
        Coming
        <br />
        Soon
      </div>

      <div className="min-w-0 flex-1">
        <span className="text-base font-normal tracking-tight text-foreground">
          Repo Unknown
        </span>
        <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-muted-foreground">
          More open source contributions are in progress. Exploring new
          repositories.
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className={pill}>Hidden</span>
          <span className={pill}>Stats</span>
        </div>
      </div>
    </div>
  );
};

export const OpenSourceComingSoonCardWide = () => {
  return (
    <div className="glass col-span-1 flex w-full flex-col justify-between gap-4 overflow-hidden p-5 opacity-70 sm:col-span-2 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[17px] font-medium tracking-tight text-foreground">
          More Contributions Coming Soon
        </span>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          Actively exploring new open source repositories and working on
          upcoming pull requests. Stay tuned.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {["Pending", "Review"].map((label) => (
          <span key={label} className={pill}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};
