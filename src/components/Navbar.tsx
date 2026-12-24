import { Menu, Moon, Sun, X } from "lucide-react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "react-router";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { prefetchRoute } from "@/lib/prefetch";

const navItems = [
  { href: "/#home", label: "Home" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

const sectionIds = ["home", "skills", "projects", "contact"];

const isActiveLink = (
  href: string,
  pathname: string,
  hash: string,
  activeSection: string | null,
) => {
  if (!href.startsWith("/#")) return pathname.startsWith(href);
  const section = href.slice(2);
  if (pathname !== "/") {
    return (
      (section === "projects" && pathname.startsWith("/projects")) ||
      (section === "contact" && pathname.startsWith("/contact"))
    );
  }
  if (activeSection) return activeSection === section;
  if (section === "home") return hash === "" || hash === "#home";
  return hash === `#${section}`;
};

const ThemeSwitch = ({
  animKey,
  onToggle,
}: {
  animKey: number;
  onToggle: () => void;
}) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label="Toggle theme"
    className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-foreground transition-[background-color,border-color,transform] duration-200 hover:border-foreground/20 hover:bg-foreground/[0.1] active:scale-90 sm:h-9 sm:w-9"
  >
    <span
      key={animKey}
      className={`relative flex size-[17px] items-center justify-center ${
        animKey > 0 ? "theme-icon-animate" : ""
      }`}
    >
      <Sun
        className="absolute size-[17px] scale-100 rotate-0 opacity-100 dark:scale-0 dark:rotate-90 dark:opacity-0"
        aria-hidden="true"
      />
      <Moon
        className="absolute size-[17px] scale-0 -rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100"
        aria-hidden="true"
      />
    </span>
  </button>
);

const Navbar = () => {
  const location = useLocation();
  const { resolvedTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [iconAnimKey, setIconAnimKey] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const themeTimer = useRef<number | undefined>(undefined);

  const toggleTheme = () => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!reducedMotion && typeof document.startViewTransition === "function") {
      document.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
          setIconAnimKey((k) => k + 1);
        });
      });
      return;
    }
    const root = document.documentElement;
    if (!reducedMotion) {
      setIconAnimKey((k) => k + 1);
      root.classList.add("theme-transition");
      window.clearTimeout(themeTimer.current);
      themeTimer.current = window.setTimeout(
        () => root.classList.remove("theme-transition"),
        420,
      );
    }
    setTheme(nextTheme);
  };

  useEffect(() => () => window.clearTimeout(themeTimer.current), []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Scroll spy: track which home-page section is currently in view.
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(null);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const docBottom = document.documentElement.scrollHeight;
      if (window.innerHeight + window.scrollY >= docBottom - 40) {
        setActiveSection("contact");
        return;
      }

      const probe = window.scrollY + 140;
      let current = "home";
      for (const id of sectionIds) {
        const el =
          document.getElementById(id) ??
          document.querySelector(`[data-slot-html="${id}"]`);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/75 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[820px] items-center justify-between gap-4 px-5">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="shrink-0 whitespace-nowrap text-lg font-normal text-foreground transition-opacity hover:opacity-80 sm:text-xl"
            style={{ fontFamily: '"Amsterdam Handwriting", cursive' }}
          >
            Anish Rajbanshi
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            <nav className="flex items-center gap-0.5" aria-label="Primary">
              {navItems.map(({ href, label }) => {
                const isActive = isActiveLink(
                  href,
                  location.pathname,
                  location.hash,
                  activeSection,
                );
                return (
                  <Link
                    key={label}
                    to={href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      if (href.startsWith("/#")) {
                        setActiveSection(href.slice(2));
                      }
                    }}
                    onMouseEnter={() => prefetchRoute(href)}
                    onFocus={() => prefetchRoute(href)}
                    className={`rounded-md px-3 py-1.5 text-sm transition-colors duration-180 ${
                      isActive
                        ? "bg-foreground/[0.08] font-medium text-foreground"
                        : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div
              className="mx-2 h-5 w-px shrink-0 bg-foreground/10"
              aria-hidden="true"
            />

            <ThemeSwitch animKey={iconAnimKey} onToggle={toggleTheme} />
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeSwitch animKey={iconAnimKey} onToggle={toggleTheme} />
            <button
              type="button"
              className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-muted-foreground transition-colors duration-180 hover:bg-foreground/[0.1] hover:text-foreground sm:h-9 sm:w-9"
              onClick={() => setIsOpen((open) => !open)}
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
            >
              <Menu
                aria-hidden="true"
                className={`absolute transition-opacity duration-200 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
                size={18}
              />
              <X
                aria-hidden="true"
                className={`absolute transition-opacity duration-200 ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
                size={18}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        aria-hidden={!isOpen}
        inert={!isOpen ? true : undefined}
        className={`fixed inset-x-0 top-16 z-40 border-b border-foreground/10 bg-background/95 backdrop-blur-md transition-[transform,opacity,visibility] duration-200 motion-reduce:transition-none md:hidden ${
          isOpen
            ? "visible pointer-events-auto translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[820px] flex-col gap-1 px-5 py-3">
          {navItems.map(({ href, label }) => {
            const isActive = isActiveLink(
              href,
              location.pathname,
              location.hash,
              activeSection,
            );
            return (
              <Link
                key={label}
                to={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  if (href.startsWith("/#")) {
                    setActiveSection(href.slice(2));
                  }
                  setIsOpen(false);
                }}
                onMouseEnter={() => prefetchRoute(href)}
                onFocus={() => prefetchRoute(href)}
                className={`rounded-md px-3 py-3 text-sm transition-colors duration-180 sm:py-2.5 ${
                  isActive
                    ? "bg-foreground/[0.08] font-medium text-foreground"
                    : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
