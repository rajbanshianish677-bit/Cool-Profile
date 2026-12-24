import { GraduationCap } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="w-full space-y-6">
      <p className="section-title">Education</p>
      <div className="glass flex items-start gap-4 p-5 sm:p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.05] text-foreground">
          <GraduationCap className="size-5" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-base font-medium tracking-tight text-foreground sm:text-[17px]">
            BCS CSNT (Hons)
          </h2>
          <p className="text-sm text-muted-foreground sm:text-[15px]">
            Lincoln International College, Nepal
          </p>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
