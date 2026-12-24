import { openSourceProjects } from "@/data/opensource";

import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { ChevronLeft, CircleDot, GitPullRequest } from "lucide-react";
import { FadeIn } from "@/components/helpers/FadeIn";
import ContributionList from "@/components/ContributionList";

const statPill =
  "inline-flex items-center gap-1.5 rounded-[10px] border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-xs text-muted-foreground";

const OpenSourceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = openSourceProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center text-xl text-muted-foreground">
        Project not found
      </div>
    );
  }

  const totalContributions = project.prs.length + project.issues.length;

  const statPills = (
    <div className="flex flex-wrap items-center gap-2">
      <span className={statPill}>
        <GitPullRequest className="h-3 w-3 text-purple-500" />
        {project.prs.length} pull request{project.prs.length !== 1 ? "s" : ""}
      </span>
      <span className={statPill}>
        <CircleDot className="h-3 w-3 text-emerald-500" />
        {project.issues.length} issue{project.issues.length !== 1 ? "s" : ""}
      </span>
      <span className={statPill}>{totalContributions} total</span>
    </div>
  );

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-8 px-5 pb-16 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/opensource")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} />
          Back to Contributions
        </button>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-white/10 bg-card p-2 sm:h-28 sm:w-28">
              <img
                src={project.logoLight}
                alt={project.name}
                className="h-full w-full object-contain dark:hidden"
              />
              <img
                src={project.logoDark}
                alt={project.name}
                className="hidden h-full w-full object-contain dark:block"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
              <h1 className="text-xl font-normal leading-none tracking-tight sm:text-[28px]">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="decoration-[0.5px] underline-offset-6 transition-all hover:underline"
                >
                  {project.name}
                </a>
              </h1>
              <p className="line-clamp-2 text-[13px] leading-snug text-muted-foreground sm:line-clamp-none sm:text-sm">
                {project.description}
              </p>
              <div className="mt-1 hidden sm:block">{statPills}</div>
            </div>
          </div>

          <div className="block w-full sm:hidden">{statPills}</div>
        </div>
      </FadeIn>

      <div className="h-px w-full bg-white/10" />

      <FadeIn delay={0.15}>
        <Tabs defaultValue="prs" className="w-full">
          <TabsList variant="line" className="w-full justify-start">
            <TabsTrigger value="prs" className="flex-none px-4">
              Pull Requests ({project.prs.length})
            </TabsTrigger>
            <TabsTrigger value="issues" className="flex-none px-4">
              Issues ({project.issues.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="prs" className="mt-6">
            <ContributionList items={project.prs} type="pr" />
          </TabsContent>

          <TabsContent value="issues" className="mt-6">
            <ContributionList items={project.issues} type="issue" />
          </TabsContent>
        </Tabs>
      </FadeIn>
    </main>
  );
};

export default OpenSourceDetail;
