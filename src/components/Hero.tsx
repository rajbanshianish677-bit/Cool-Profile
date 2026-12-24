import { BookText, ChevronDown, ChevronRight, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { Link } from "react-router";

const heroRoles: { lead: string; suffix?: string }[] = [
  { lead: "Cybersecurity", suffix: "Student" },
  { lead: "Networking", suffix: "Student" },
  { lead: "Security Researcher" },
  { lead: "Linux", suffix: "Student" },
  { lead: "Ethical Hacking", suffix: "Student" },
  { lead: "Cyber Defense", suffix: "Student" },
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % heroRoles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      className="relative flex min-h-[100dvh] flex-col justify-center pt-20 pb-16 [@media(max-height:460px)]:pt-20 [@media(max-height:460px)]:pb-10"
      id="home"
    >
      <div className="space-y-5 sm:space-y-6 [@media(max-height:460px)]:space-y-3">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="shrink-0 transform-gpu overflow-hidden rounded-full">
            <img
              src={`${import.meta.env.BASE_URL}images/anish.webp`}
              alt="Anish Rajbanshi"
              fetchPriority="high"
              width={176}
              height={176}
              className="block h-24 w-24 shrink-0 object-cover object-center sm:h-44 sm:w-44 [@media(max-height:460px)]:h-20 [@media(max-height:460px)]:w-20"
            />
          </div>
          <div className="flex min-w-0 flex-col justify-center gap-2">
            <h1 className="text-[clamp(1.2rem,4.5vw,2.6rem)] font-medium leading-tight tracking-tight text-foreground">
              <span>Anish Rajbanshi</span>
              <svg
                viewBox="0 0 22 22"
                className="ml-1.5 inline-block h-5 w-5 align-middle -translate-y-[1px] sm:ml-2 sm:h-7 sm:w-7"
                aria-label="Verified"
                role="img"
              >
                <path
                  fill="#1D9BF0"
                  d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"
                />
                <path
                  fill="#ffffff"
                  d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"
                />
              </svg>
            </h1>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                Kathmandu, Nepal
                <svg
                  viewBox="0 0 726 885"
                  className="inline-block h-4 w-auto shrink-0"
                  aria-label="Nepal flag"
                  role="img"
                >
                  <path fill="#003893" d="M0 0h726v885H0z" opacity="0" />
                  <path fill="#003893" d="M15 24v837h641L279 441h427L15 24z" />
                  <path fill="#DC143C" d="M42 74v760h551L218 414h423L42 74z" />
                  <path
                    fill="#fff"
                    d="M214 299c0 54-43 97-97 97s-97-43-97-97c0 68 43 125 97 125s97-57 97-125z"
                    transform="translate(86 -10) scale(0.9)"
                  />
                  <circle cx="192" cy="618" r="76" fill="#fff" />
                </svg>
              </span>
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="text-[clamp(1.375rem,3vw,2.15rem)] font-normal leading-[1.3] tracking-tight text-balance text-foreground">
            <span key={roleIndex} className="hero-word-animate inline-block">
              {heroRoles[roleIndex].lead}
              {heroRoles[roleIndex].suffix ? (
                <>
                  {" "}
                  <span className="font-light text-muted-foreground">
                    {heroRoles[roleIndex].suffix}
                  </span>
                </>
              ) : null}
            </span>
          </h2>
          <p className="max-w-[65ch] text-base font-light leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8">
            &ldquo;Curiosity drives learning.&rdquo; I build networks, Linux
            labs, and software. Focused on{" "}
            <span className="inline align-middle">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="tech-pill mr-1.5 mb-1.5 align-middle"
                >
                  <TechIcon item={skill} className="h-4 w-4" />
                  {skill.name}
                </span>
              ))}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-4 sm:pt-10">
            <div className="flex w-full sm:hidden">
              <span className="hero-bubble pointer-events-none max-w-full rounded-full border border-foreground/15 bg-popover px-3 py-1.5 text-xs font-medium text-foreground shadow-lg">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400"
                  />
                  Open to internships &amp; learning opportunities
                </span>
              </span>
            </div>
            <Link to="/contact" className="btn-primary min-h-11 sm:min-h-0">
              Get in Touch
              <ChevronRight
                className="nudge-right"
                size={14}
                strokeWidth={2.25}
                aria-hidden="true"
              />
            </Link>
            <div className="relative inline-flex">
              <span className="hero-bubble pointer-events-none hidden sm:block sm:absolute sm:bottom-full sm:left-1/2 sm:z-10 sm:mb-3 sm:-translate-x-1/2 sm:whitespace-nowrap rounded-full border border-foreground/15 bg-popover px-3 py-1.5 text-xs font-medium text-foreground shadow-lg">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400"
                  />
                  Open to internships &amp; learning opportunities
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-foreground/15 bg-popover"
                />
              </span>
              <a
                href="https://drive.google.com/file/d/1gyUcGHVT9PLOx939w_IJ2ShPmy-aRtPo/view?usp=drivesdk"
                target="_blank"
                rel="noreferrer"
                className="btn-glass min-h-11 sm:min-h-0"
              >
                Resume
                <BookText size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <Link
        to="/#skills"
        aria-label="Scroll down"
        className="absolute bottom-3 left-1/2 -translate-x-1/2 p-3 text-muted-foreground/70 transition-[color,transform] duration-200 hover:translate-y-0.5 hover:text-foreground [@media(max-height:460px)]:hidden"
      >
        <ChevronDown className="size-5" aria-hidden="true" />
      </Link>
    </section>
  );
};

export default Hero;
