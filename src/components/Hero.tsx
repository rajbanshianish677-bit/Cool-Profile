import { BookText, ChevronRight } from "lucide-react";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { socials } from "@/data/socials";
import SocialIcon from "./helpers/SocialIcon";
import { motion } from "motion/react";
import { Link } from "react-router";

import { containerVariants, itemVariants } from "@/lib/motionVariants";

const Hero = () => {
  return (
    <section
      className="flex flex-col justify-center pt-[144px] pb-2 sm:pt-[160px]"
      id="home"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6 sm:space-y-8"
      >
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-4 sm:gap-6"
        >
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
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-5">
          <h2 className="text-[1.7rem] font-normal leading-[1.3] tracking-tight text-foreground sm:text-[2rem] md:text-[2.15rem]">
            Cybersecurity &amp; Networking Student -{" "}
            <span className="font-light text-muted-foreground">
              BCS CSNT (Hons), Lincoln International College, Nepal.
            </span>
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
              href="/Anish_Rajbanshi_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-glass"
            >
              Resume
              <BookText size={15} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
