import { useState } from "react";
import SkillRow from "./helpers/SkillRow";
import TechIcon from "./helpers/TechIcon";
import { skillRows } from "@/data/tech";
import { LayoutGrid, List } from "lucide-react";

const SkillSection = () => {
  const [isInline, setIsInline] = useState(false);

  return (
    <section id="skills" className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <p className="section-title">Technologies</p>
        <button
          onClick={() => setIsInline(!isInline)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-muted-foreground transition-colors duration-180 hover:bg-white/10 hover:text-foreground"
          title={isInline ? "Show animated rows" : "Show inline"}
          aria-label="Toggle inline view"
        >
          {isInline ? <List size={16} /> : <LayoutGrid size={16} />}
        </button>
      </div>

      {isInline ? (
        <div className="flex flex-col gap-4 pt-2">
          {skillRows.map((row, index) => (
            <div key={index} className="flex flex-wrap gap-2 sm:gap-3">
              {row.items.map((skill) => (
                <span key={skill.name} className="chip-glass">
                  <TechIcon item={skill} className="h-4 w-4" />
                  {skill.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      ) : (
        // Edge fade uses a mask (not a solid colour) so the background stays visible
        <div className="flex flex-col gap-4 [-webkit-mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)] [mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)]">
          {skillRows.map((row) => (
            <SkillRow
              key={`${row.direction}-${row.items[0].name}`}
              skills={row.items}
              direction={row.direction}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default SkillSection;
