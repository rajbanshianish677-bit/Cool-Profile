import { BookText, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { socials } from "@/data/socials";
import SocialIcon from "./helpers/SocialIcon";
import { Link } from "react-router";

const heroRoles = [
  "Cybersecurity",
  "Networking",
  "Linux",
  "Ethical Hacking",
  "Cyber Defense",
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
      className="flex min-h-[100svh] flex-col justify-center pt-20 pb-8"
      id="home"
    >
      <div className="space-y-5 sm:space-y-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="shrink-0 transform-gpu overflow-hidden rounded-full">
            <img
              src={`${import.meta.env.BASE_URL}images/anish.webp`}
              alt="Anish Rajbanshi"
              decoding="async"
              width={144}
              height={144}
              className="block h-30 w-30 shrink-0 object-cover object-center sm:h-36 sm:w-36"
            />
          </div>
          <div className="flex flex-col justify-center gap-3">
            <h1 className="text-[26px] font-medium tracking-tight text-foreground sm:text-[28px]">
              Anish Rajbanshi
            </h1>
            <div className="flex items-center gap-3 sm:gap-4">
              {socials.map(({ name, icon, darkIcon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-opacity duration-180 hover:opacity-75"
                >
                  <SocialIcon
                    icon={icon}
                    darkIcon={darkIcon}
                    alt={name}
                    className="h-6 w-6 sm:h-7 sm:w-7"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="text-[1.7rem] font-normal leading-[1.3] tracking-tight text-foreground sm:text-[2rem] md:text-[2.15rem]">
            <span key={roleIndex} className="hero-word-animate inline-block">
              {heroRoles[roleIndex]}
            </span>{" "}
            <span className="font-light text-muted-foreground">Student</span>
          </h2>
          <p className="text-base font-light leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            "Curiosity drives learning." I build networks, Linux labs, and
            software. Focused on{" "}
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
            </span>{" "}
            Open to internships and collaborations, based in Kathmandu, Nepal.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/contact" className="btn-primary">
              Get in Touch
              <ChevronRight
                className="nudge-right"
                size={14}
                strokeWidth={2.25}
              />
            </Link>
            <a
              href="https://drive.google.com/file/d/1gyUcGHVT9PLOx939w_IJ2ShPmy-aRtPo/view?usp=drivesdk"
              target="_blank"
              rel="noreferrer"
              className="btn-glass"
            >
              Resume
              <BookText size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
