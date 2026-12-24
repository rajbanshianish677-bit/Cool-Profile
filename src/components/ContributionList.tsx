import type { Contribution } from "@/data/opensource";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  GitPullRequestDraft,
  GitMerge,
  CircleDot,
  GitPullRequest,
  ArrowUpRight,
} from "lucide-react";

const StatusIcon = ({
  status,
  type,
}: {
  status: Contribution["status"];
  type: "pr" | "issue";
}) => {
  if (type === "issue") {
    return status === "Closed" ? (
      <CircleDot className="w-4 h-4 text-red-500 shrink-0" />
    ) : (
      <CircleDot className="w-4 h-4 text-emerald-500 shrink-0" />
    );
  }
  if (status === "Merged")
    return <GitMerge className="w-4 h-4 text-purple-500 shrink-0" />;
  if (status === "Closed")
    return <GitPullRequestDraft className="w-4 h-4 text-red-500 shrink-0" />;
  return <GitPullRequest className="w-4 h-4 text-emerald-500 shrink-0" />;
};

const statusLabel: Record<Contribution["status"], string> = {
  Merged: "Merged",
  Open: "Open",
  Closed: "Closed",
};

const statusColor: Record<Contribution["status"], string> = {
  Merged: "text-purple-500",
  Open: "text-emerald-500",
  Closed: "text-red-500",
};

const ContributionList = ({
  items,
  type,
}: {
  items: Contribution[];
  type: "pr" | "issue";
}) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
        <div className="w-10 h-10 rounded-[10px] border border-foreground/10 bg-foreground/[0.04] flex items-center justify-center">
          {type === "pr" ? (
            <GitPullRequest
              className="w-4 h-4 text-muted-foreground"
              aria-hidden="true"
            />
          ) : (
            <CircleDot
              className="w-4 h-4 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {type === "pr" ? "No pull requests yet." : "No issues raised yet."}
        </p>
      </div>
    );
  }

  return (
    <Accordion type="multiple" className="w-full">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="border-foreground/10"
        >
          <AccordionTrigger className="hover:no-underline py-4 gap-4 items-start group/trigger">
            <div className="flex items-start gap-3 flex-1 min-w-0 text-left">
              {/* Status icon */}
              <div className="mt-0.5 shrink-0" aria-hidden="true">
                <StatusIcon status={item.status} type={type} />
              </div>

              {/* Title block */}
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <span className="wrap-break-word text-[14px] font-normal leading-snug tracking-tight text-foreground">
                  {item.title}
                </span>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    #{item.id}
                  </span>
                  <span
                    className="h-2.5 w-px bg-foreground/15"
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-xs ${statusColor[item.status]}`}
                  >
                    {statusLabel[item.status]}
                  </span>
                  <span
                    className="h-2.5 w-px bg-foreground/15"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {item.date}
                  </span>
                </div>
              </div>
            </div>
          </AccordionTrigger>

          <AccordionContent>
            <div className="ml-7 space-y-2 border-l border-foreground/10 pb-4 pl-4">
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
              >
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default ContributionList;
