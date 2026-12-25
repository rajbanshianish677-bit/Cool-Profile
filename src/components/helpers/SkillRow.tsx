import { memo } from "react";
import TechIcon from "./TechIcon";
import type { TechItem } from "@/data/tech";

const SkillRow = memo(
  ({
    skills,
    direction,
  }: {
    skills: TechItem[];
    direction: "left" | "right";
  }) => (
    <div className="overflow-hidden">
      <div
        className={`flex gap-3 w-max will-change-transform hover:[animation-play-state:paused] ${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        }`}
      >
        {[...skills, ...skills].map((skill, i) => (
          <span
            key={`${skill.name}-${i}`}
            className="chip-glass [backdrop-filter:none] [-webkit-backdrop-filter:none]"
          >
            <TechIcon item={skill} className="w-4 h-4" />
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  ),
);
SkillRow.displayName = "SkillRow";

export default SkillRow;
