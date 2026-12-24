import { socials } from "@/data/socials";
import { useTheme } from "next-themes";
import { ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const { resolvedTheme } = useTheme();

  return (
    <section id="contact" className="w-full space-y-6">
      <p className="section-title">Contact</p>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col justify-center gap-4">
          <h2 className="text-[28px] font-normal tracking-tight sm:text-[32px]">
            Let's connect
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Open to internships and collaborations in cybersecurity, networking,
            Linux, AI, and software. Based in Kathmandu, Nepal — reach me on any
            channel here.
          </p>
        </div>

        <div className="flex flex-col justify-center gap-3">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("mailto") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto") ? undefined : "noreferrer"}
              className="glass group flex items-center justify-between p-4 transition-[border-color,background] duration-250 hover:border-(--glass-border-hover) hover:bg-(--glass-bg-strong)"
            >
              <div className="flex items-center gap-4">
                <img
                  src={
                    resolvedTheme === "dark" && social.darkIcon
                      ? social.darkIcon
                      : social.icon
                  }
                  alt={social.name}
                  className="h-6 w-6 rounded-sm object-contain"
                />
                <span className="text-[15px] tracking-tight">
                  {social.name}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
