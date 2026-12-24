import { openSourceProjects } from "@/data/opensource";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import OpenSourceCard from "./OpenSourceCard";
import { FadeIn } from "./helpers/FadeIn";

const OpenSourceSection = () => {
  if (openSourceProjects.length === 0) return null;
  const preview = openSourceProjects.slice(0, 4);

  return (
    <section id="opensource" className="w-full space-y-6">
      <p className="section-title">Contributions</p>

      <div className="flex flex-col gap-4">
        {preview.map((project, index) => (
          <FadeIn
            key={project.slug}
            delay={index * 0.06}
            yOffset={16}
            duration={0.45}
          >
            <OpenSourceCard project={project} />
          </FadeIn>
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <Link to="/opensource" className="btn-glass">
          View all Contributions ({openSourceProjects.length})
          <ChevronRight className="nudge-right" size={14} strokeWidth={2.25} />
        </Link>
      </div>
    </section>
  );
};

export default OpenSourceSection;
