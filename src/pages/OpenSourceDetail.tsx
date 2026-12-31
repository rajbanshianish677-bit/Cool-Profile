import { openSourceProjects } from "@/data/opensource";

import { Link, useParams } from "react-router";
import { useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { ChevronLeft, CircleDot, GitPullRequest } from "lucide-react";
import { FadeIn } from "@/components/helpers/FadeIn";
import ContributionList from "@/components/ContributionList";
import StatusPage from "./StatusPage";

const statPill =
  "inline-flex items-center gap-1.5 rounded-[10px] border border-foreground/10 bg-foreground/[0.04] px-2.5 py-1.5 text-xs tabular-nums text-muted-foreground";

const OpenSourceDetail = () => {
  const { slug } = useParams();
  const project = openSourceProjects.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = project
      ? `${project.name} | Anish Rajbanshi`
      : "404 Not Found | Anish Rajbanshi";
  }, [project]);

  if (!project) {
    return <StatusPage status={404} />;
  }

  const totalContributions = project.prs.length + project.issues.length;

  const statPills = (
    <div className="flex flex-wrap items-center gap-2">
      <span className={statPill}>
        <GitPullRequest
          className="h-3 w-3 text-purple-500"
          aria-hidden="true"
        />
        {project.prs.length} pull request{project.prs.length !== 1 ? "s" : ""}
      </span>
      <span className={statPill}>
        <CircleDot className="h-3 w-3 text-emerald-500" aria-hidden="true" />
        {project.issues.length} issue{project.issues.length !== 1 ? "s" : ""}
      </span>
      <span className={statPill}>{totalContributions} total</span>
    </div>
  );

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[820px] flex-col space-y-8 px-5 pb-16 pt-28"
    >
      <FadeIn yOffset={10} duration={0.4}>
        <Link
          to="/opensource"
          className="nav-link -ml-3 flex min-h-11 w-fit items-center gap-2 sm:min-h-0"
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" />
          Back to Contributions
        </Link>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-foreground/10 bg-card p-2 sm:h-28 sm:w-28">
              <img
                src={project.logoLight}
                alt={project.name}
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain dark:hidden"
              />
              <img
                src={project.logoDark}
                alt={project.name}
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="hidden h-full w-full object-contain dark:block"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
              <h1 className="text-xl font-normal leading-none tracking-tight sm:text-[28px]">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="decoration-[0.5px] underline-offset-6 transition-colors hover:underline"
                >
                  {project.name}
                </a>
              </h1>
              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground sm:line-clamp-none">
                {project.description}
              </p>
              <div className="mt-1 hidden sm:block">{statPills}</div>
            </div>
          </div>

          <div className="block w-full sm:hidden">{statPills}</div>
        </div>
      </FadeIn>

      <div className="h-px w-full bg-foreground/10" />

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
