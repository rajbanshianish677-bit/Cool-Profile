import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Footer = () => {
  const [showCredit, setShowCredit] = useState(false);
  const creditRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showCredit) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!creditRef.current?.contains(event.target as Node)) {
        setShowCredit(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowCredit(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showCredit]);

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
              &copy; 2027
            </span>
            <span className="text-[13px] font-medium tracking-tight text-foreground">
              Anish Rajbanshi
            </span>
          </p>

          <div className="relative" ref={creditRef}>
            <button
              type="button"
              onClick={() => setShowCredit((open) => !open)}
              aria-expanded={showCredit}
              aria-haspopup="dialog"
              className="text-[11px] text-muted-foreground/45 transition-colors hover:text-muted-foreground"
            >
              Credits &amp; thanks
            </button>

            {showCredit ? (
              <div
                role="dialog"
                aria-label="Credits and thanks"
                className="glass absolute bottom-full left-1/2 z-20 mb-2 w-64 -translate-x-1/2 rounded-xl p-3 text-left shadow-lg sm:left-0 sm:translate-x-0"
              >
                <p className="text-[11px] font-medium tracking-tight text-foreground">
                  Special thanks
                </p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  Design inspiration and original portfolio base by{" "}
                  <a
                    href="https://github.com/CharanMunur/Portfolio"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-foreground underline decoration-foreground/30 underline-offset-2 transition-colors hover:decoration-foreground/70"
                  >
                    CharanMunur/Portfolio
                  </a>
                  .
                </p>
              </div>
            ) : null}
          </div>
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
