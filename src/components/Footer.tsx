import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="mx-auto w-full max-w-[820px] px-5 pb-[max(3rem,env(safe-area-inset-bottom))] sm:pb-14">
      <footer className="flex flex-col items-center gap-4 border-t border-foreground/10 pt-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span className="text-[13px] tabular-nums text-caption">
              &copy; 2026
            </span>
            <span className="text-[13px] font-medium tracking-tight text-foreground">
              Anish Rajbanshi
            </span>
          </p>
          <a
            href="https://github.com/CharanMunur/Portfolio"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-muted-foreground/45 transition-colors hover:text-muted-foreground"
          >
            Based on CharanMunur/Portfolio
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="nav-link flex min-h-11 cursor-pointer items-center gap-1.5 px-3 py-2 text-[13px] sm:min-h-0 sm:py-1.5"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
};

export default Footer;
