import { FadeIn } from "@/components/helpers/FadeIn";
import { socials } from "@/data/socials";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const { resolvedTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-8 px-5 pb-16 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} /> Back to Home
        </button>
      </FadeIn>

      <div className="grid grid-cols-1 gap-12 pt-4 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col justify-center gap-6">
          <FadeIn delay={0.1}>
            <h1 className="text-[28px] font-normal tracking-tight sm:text-[32px]">
              Let's connect
            </h1>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your visions. Whether you have a
              question or just want to say hi, feel free to drop a message!
            </p>
          </FadeIn>
        </div>

        <div className="flex flex-col justify-center gap-3">
          {socials.map((social, index) => (
            <FadeIn key={social.name} delay={0.2 + index * 0.05}>
              <a
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  social.href.startsWith("mailto") ? undefined : "noreferrer"
                }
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
            </FadeIn>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Contact;
