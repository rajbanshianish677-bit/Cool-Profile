import { openSourceProjects } from "@/data/opensource";
import OpenSourceCard from "@/components/OpenSourceCard";
import { FadeIn } from "@/components/helpers/FadeIn";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  OpenSourceComingSoonCard,
  OpenSourceComingSoonCardWide,
} from "@/components/OpenSourceComingSoonCard";

const OpenSource = () => {
  const navigate = useNavigate();
  const isEven = openSourceProjects.length % 2 === 0;

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-12 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} /> Back to Home
        </button>
      </FadeIn>

      <FadeIn
        delay={0.1}
        yOffset={15}
        duration={0.5}
        className="flex flex-col gap-2"
      >
        <h1 className="text-[26px] font-normal tracking-tight">
          Open Source Contributions
        </h1>
        <p className="text-sm text-muted-foreground">
          These are my some open source contributions in projects and
          communities.
        </p>
      </FadeIn>

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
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
          <FadeIn delay={0.15 + openSourceProjects.length * 0.05} yOffset={20}>
            <OpenSourceComingSoonCard />
          </FadeIn>
        )}
      </div>
    </main>
  );
};

export default OpenSource;
