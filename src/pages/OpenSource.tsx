import { openSourceProjects } from "@/data/opensource";
import OpenSourceCard from "@/components/OpenSourceCard";
import { FadeIn } from "@/components/helpers/FadeIn";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";

import {
  OpenSourceComingSoonCard,
  OpenSourceComingSoonCardWide,
} from "@/components/OpenSourceComingSoonCard";

const OpenSource = () => {
  const isEven = openSourceProjects.length % 2 === 0;

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-12 pt-28"
    >
      <FadeIn yOffset={10} duration={0.4}>
        <Link
          to="/"
          className="nav-link -ml-3 flex min-h-11 w-fit items-center gap-2 sm:min-h-0"
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" /> Back
          to Home
        </Link>
      </FadeIn>

      <FadeIn
        delay={0.1}
        yOffset={15}
        duration={0.5}
        className="flex flex-col gap-2"
      >
        <h1 className="text-[clamp(1.625rem,3vw,2rem)] font-normal tracking-tight text-balance">
          Open Source Contributions
        </h1>
        <p className="max-w-[65ch] text-base text-muted-foreground">
          Open source contributions across projects and communities.
        </p>
      </FadeIn>

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
        {openSourceProjects.length === 0 ? (
          <div className="glass col-span-1 flex flex-col items-start gap-4 p-6 sm:col-span-2">
            <p className="max-w-[60ch] text-base text-muted-foreground">
              No public contributions listed yet. Pull requests and issues will
              appear here as they land.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary min-h-11 sm:min-h-0">
                View Projects
              </Link>
              <Link to="/contact" className="btn-glass min-h-11 sm:min-h-0">
                Contact
              </Link>
            </div>
          </div>
        ) : (
          <>
            {openSourceProjects.map((project, idx) => (
              <FadeIn key={project.slug} delay={0.15 + idx * 0.05} yOffset={20}>
                <OpenSourceCard project={project} />
              </FadeIn>
            ))}
            {isEven ? (
              <FadeIn
                delay={0.15 + openSourceProjects.length * 0.05}
                yOffset={20}
                className="col-span-1 sm:col-span-2"
              >
                <OpenSourceComingSoonCardWide />
              </FadeIn>
            ) : (
              <FadeIn
                delay={0.15 + openSourceProjects.length * 0.05}
                yOffset={20}
              >
                <OpenSourceComingSoonCard />
              </FadeIn>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default OpenSource;
