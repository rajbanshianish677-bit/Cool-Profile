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
    <div className="mx-auto w-full max-w-[820px] px-5 pb-12 sm:pb-14">
      <footer className="flex flex-col items-center gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          <span className="text-[13px] text-caption">&copy; 2026</span>
          <span className="text-[13px] font-medium tracking-tight text-foreground">
            Anish Rajbanshi
          </span>
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="nav-link flex cursor-pointer items-center gap-1.5 !px-3 !py-1.5 text-[13px]"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </button>
      </footer>
    </div>
  );
};

export default Footer;
