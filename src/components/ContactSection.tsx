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
              aria-label={
                social.handle ? `${social.name}: ${social.handle}` : social.name
              }
              target={social.href.startsWith("mailto") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto") ? undefined : "noreferrer"}
              className="glass group flex min-h-14 items-center justify-between gap-3 p-4 transition-[border-color,background] duration-250 hover:border-(--glass-border-hover) hover:bg-(--glass-bg-strong)"
            >
              <div className="flex min-w-0 items-center gap-4">
                {social.darkIcon ? (
                  <>
                    <img
                      src={social.icon}
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                      className="block h-6 w-6 shrink-0 rounded-sm object-contain dark:hidden"
                    />
                    <img
                      src={social.darkIcon}
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                      className="hidden h-6 w-6 shrink-0 rounded-sm object-contain dark:block"
                    />
                  </>
                ) : (
                  <img
                    src={social.icon}
                    alt=""
                    width={24}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    className="h-6 w-6 shrink-0 rounded-sm object-contain"
                  />
                )}
                <span className="flex min-w-0 flex-col">
                  <span className="text-[15px] font-medium leading-tight tracking-tight text-foreground">
                    {social.name}
                  </span>
                  {social.handle ? (
                    <span className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-200 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
                      <span className="overflow-hidden truncate text-xs text-muted-foreground">
                        {social.handle}
                      </span>
                    </span>
                  ) : null}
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
