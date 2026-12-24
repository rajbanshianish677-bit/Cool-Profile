import { ArrowUpRight, GraduationCap } from "lucide-react";

const COURSE_URL =
  "https://licnepal.edu.np/course/bachelor-of-computer-science-cyber-security-network-technology-bcs-csnt/";
const COLLEGE_URL = "https://licnepal.edu.np";
const UNIVERSITY_URL = "https://www.lincoln.edu.my/";

const focusAreas = [
  "Network Protocols",
  "System Administration",
  "Secure Network Design",
  "Encryption",
  "Intrusion Detection",
  "Ethical Hacking",
  "Penetration Testing",
  "Cyber Risk Management",
  "Cyber Law",
  "Legal Issues",
];

const EducationSection = () => {
  return (
    <section id="education" className="w-full space-y-6">
      <h2 className="section-title">Education</h2>
      <div className="glass p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/[0.05] text-foreground">
            <GraduationCap className="size-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-medium tracking-tight text-foreground sm:text-[17px]">
                <a
                  href={COURSE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-baseline gap-1 underline-offset-4 hover:underline"
                >
                  <span>
                    Bachelor of Computer Science in Network Technology &amp;
                    Cyber Security (Hons)
                  </span>
                  <ArrowUpRight
                    className="inline size-3.5 shrink-0 translate-y-0.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              </h3>
              <span className="shrink-0 rounded-full border border-foreground/10 bg-foreground/[0.04] px-2.5 py-0.5 text-xs tabular-nums text-muted-foreground">
                Nov 2025 &ndash; Present
              </span>
            </div>
            <p className="text-sm text-muted-foreground sm:text-[15px]">
              <a
                href={COLLEGE_URL}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Lincoln International College
              </a>
              , Kathmandu, Nepal
            </p>
            <p className="text-xs text-muted-foreground/80">
              BCS.CSNT &middot; Affiliated with{" "}
              <a
                href={UNIVERSITY_URL}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Lincoln University College
              </a>
              , Malaysia
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground">
          Combines programming, system administration, and network protocols
          with specialized training in cybersecurity, network defense, cyber
          law, legal issues, and risk management.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-2.5 py-0.5 text-xs text-muted-foreground"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
