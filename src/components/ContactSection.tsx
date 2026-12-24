import { socials } from "@/data/socials";
import { ArrowUpRight } from "lucide-react";

const ContactSection = ({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) => {
  const Heading = headingAs;

  return (
    <section id="contact" className="w-full">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col justify-center gap-4">
          <Heading className="text-[clamp(1.75rem,3vw,2rem)] font-normal tracking-tight text-balance">
            Let&rsquo;s connect
          </Heading>
          <p className="max-w-[65ch] text-base leading-relaxed text-pretty text-muted-foreground">
            Open to internships and collaborations in cybersecurity, networking,
            Linux, AI, and software. Based in Kathmandu, Nepal &mdash; reach me
            on any channel here.
          </p>
        </div>

        <div className="flex flex-col justify-center gap-3">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("mailto") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto") ? undefined : "noreferrer"}
              className="glass group flex min-h-14 items-center justify-between p-4 transition-[border-color,background] duration-250 hover:border-(--glass-border-hover) hover:bg-(--glass-bg-strong)"
            >
              <div className="flex items-center gap-4">
                {social.darkIcon ? (
                  <>
                    <img
                      src={social.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="block h-6 w-6 rounded-sm object-contain dark:hidden"
                    />
                    <img
                      src={social.darkIcon}
                      alt=""
                      width={24}
                      height={24}
                      className="hidden h-6 w-6 rounded-sm object-contain dark:block"
                    />
                  </>
                ) : (
                  <img
                    src={social.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 rounded-sm object-contain"
                  />
                )}
                <span className="text-[15px] tracking-tight">
                  {social.name}
                </span>
              </div>
              <ArrowUpRight
                className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
