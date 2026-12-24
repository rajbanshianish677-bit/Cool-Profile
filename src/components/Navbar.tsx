import { Menu, Moon, Sun, X } from "lucide-react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "react-router";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { prefetchRoute } from "@/lib/prefetch";

const navItems = [
  { href: "/#home", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

const isActiveLink = (href: string, pathname: string, hash: string) => {
  if (!href.startsWith("/#")) return pathname.startsWith(href);
  const section = href.slice(2);
  if (pathname !== "/") {
    return (
      (section === "projects" && pathname.startsWith("/projects")) ||
      (section === "contact" && pathname.startsWith("/contact"))
    );
  }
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
    className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-foreground transition-[background-color,border-color,transform] duration-200 hover:border-foreground/20 hover:bg-foreground/[0.1] active:scale-90"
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
  const [hidden, setHidden] = useState(false);
  const [iconAnimKey, setIconAnimKey] = useState(0);
  const themeTimer = useRef<number | undefined>(undefined);
  const suppressHideUntil = useRef(0);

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

  // Hide the pill when scrolling down, bring it back on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (performance.now() < suppressHideUntil.current) {
        lastY = y;
        return;
      }
      if (y > lastY && y > 120) {
        setHidden(true);
        setIsOpen(false);
      } else if (y < lastY) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Main Navbar */}
      <nav
        style={{
          transform: hidden
            ? "translate(-50%, -6rem) scale(0.8)"
            : "translate(-50%, 0) scale(1)",
          opacity: hidden ? 0 : 1,
        }}
        className={`nav-glass fixed left-1/2 top-7 z-50 flex w-auto max-w-[90%] items-center rounded-full px-6 py-3 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          hidden ? "pointer-events-none" : ""
        }`}
      >
        <div className="flex h-10 w-full items-center justify-between gap-4 px-2 md:w-auto md:justify-start">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="shrink-0 whitespace-nowrap text-lg font-normal text-foreground transition-opacity hover:opacity-80 sm:text-xl"
            style={{ fontFamily: "Amsterdam Handwriting" }}
          >
            Anish Rajbanshi
          </Link>

          {/* Desktop Navigation Links */}
          <div className="isolate hidden flex-1 items-center justify-end gap-0.5 pr-2 lg:flex">
            {navItems.map(({ href, label }) => {
              const isActive = isActiveLink(
                href,
                location.pathname,
                location.hash,
              );
              return (
                <Link
                  key={label}
                  to={href}
                  onClick={() => {
                    suppressHideUntil.current = performance.now() + 1700;
                    setIsOpen(false);
                  }}
                  onMouseEnter={() => prefetchRoute(href)}
                  onFocus={() => prefetchRoute(href)}
                  className="nav-link relative whitespace-nowrap !px-2.5 !py-2 !text-[15px] !font-light"
                  data-active={isActive}
                >
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-full border border-foreground/25 bg-linear-to-b from-foreground/[0.14] to-foreground/[0.08] bg-clip-padding" />
                  )}
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Divider */}
          <div
            className="mx-2 hidden h-6 w-px shrink-0 bg-foreground/10 lg:block"
            aria-hidden="true"
          />

          {/* Theme Switcher */}
          <div className="hidden shrink-0 items-center lg:flex">
            <ThemeSwitch animKey={iconAnimKey} onToggle={toggleTheme} />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-180 hover:bg-foreground/[0.06] hover:text-foreground lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <Menu
              className={`absolute transition-opacity duration-200 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
              size={20}
            />
            <X
              className={`absolute transition-opacity duration-200 ${
                isOpen ? "opacity-100" : "opacity-0"
              }`}
              size={20}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`nav-glass fixed left-1/2 top-[108px] z-50 flex max-h-[calc(100dvh-128px)] w-full max-w-[90%] -translate-x-1/2 origin-top flex-col gap-3 overflow-y-auto rounded-3xl p-4 transition-all duration-200 motion-reduce:transition-none lg:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1">
          {navItems.map(({ href, label }) => (
            <Link
              key={label}
              to={href}
              onClick={() => {
                suppressHideUntil.current = performance.now() + 1700;
                setIsOpen(false);
              }}
              onMouseEnter={() => prefetchRoute(href)}
              onFocus={() => prefetchRoute(href)}
              className="nav-link !rounded-xl !px-3 !py-2.5 !text-base"
              data-active={isActiveLink(href, location.pathname, location.hash)}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="h-px w-full bg-foreground/10" aria-hidden="true" />

        <div className="flex items-center justify-between px-1">
          <span className="text-base text-muted-foreground">Theme</span>
          <ThemeSwitch animKey={iconAnimKey} onToggle={toggleTheme} />
        </div>
      </div>
    </>
  );
};

export default Navbar;
