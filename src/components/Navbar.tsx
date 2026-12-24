import { Menu, Moon, Sun, TvMinimal, X } from "lucide-react";
import { Link, useLocation } from "react-router";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const navItems = [{ href: "/projects", label: "Projects" }];

const themes = [
  { theme: "system", icon: TvMinimal },
  { theme: "light", icon: Sun },
  { theme: "dark", icon: Moon },
];

// Motion settings: tweak here.
// active pill: soft spring with a tiny settle (liquid feel). hover pill: quicker, no overshoot.
const activeSpring = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.9,
} as const;
const hoverSpring = { type: "spring", stiffness: 500, damping: 38 } as const;

const ThemeSwitch = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: "light" | "dark" | "system") => void;
}) => (
  <Tabs
    value={value}
    onValueChange={(v) => onChange(v as "light" | "dark" | "system")}
  >
    <TabsList className="flex shrink-0 gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
      {themes.map(({ theme, icon: Icon }) => (
        <TabsTrigger
          key={theme}
          value={theme}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-transparent text-muted-foreground transition-colors duration-180 hover:text-foreground data-[state=active]:bg-white/10 data-[state=active]:text-foreground! data-[state=active]:shadow-none dark:data-[state=active]:bg-white/10 dark:data-[state=active]:border-transparent"
        >
          <Icon className="size-[15px]" />
        </TabsTrigger>
      ))}
    </TabsList>
  </Tabs>
);

const Navbar = () => {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const currentTheme = theme ?? "system";
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  // Hide the pill when scrolling down, bring it back on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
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
      <motion.nav
        initial={reduceMotion ? false : { y: -40, scale: 0.85, opacity: 0 }}
        animate={
          hidden
            ? { y: -96, scale: 0.8, opacity: 0 }
            : { y: 0, scale: 1, opacity: 1 }
        }
        transition={
          reduceMotion
            ? { duration: 0.15 }
            : { type: "spring", stiffness: 400, damping: 32, mass: 0.9 }
        }
        className={`nav-glass fixed left-1/2 top-7 z-50 flex w-auto max-w-[90%] -translate-x-1/2 items-center rounded-full px-6 py-3 ${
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
          <div
            className="isolate hidden flex-1 items-center justify-end gap-1 pr-3 md:flex"
            onPointerLeave={() => setHovered(null)}
          >
            {navItems.map(({ href, label }) => {
              const isActive = location.pathname.startsWith(href);
              return (
                <Link
                  key={label}
                  to={href}
                  className="nav-link relative whitespace-nowrap !px-3 !py-2 !text-base !font-light hover:bg-transparent data-[active=true]:bg-transparent"
                  data-active={isActive}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setHovered(href);
                  }}
                  onFocus={() => setHovered(href)}
                  onBlur={() => setHovered(null)}
                >
                  {/* faint highlight that follows the mouse from link to link */}
                  <AnimatePresence>
                    {hovered === href && (
                      <motion.span
                        key="hover-pill"
                        layoutId="nav-hover-pill"
                        className="absolute inset-0 -z-20 rounded-full bg-foreground/[0.07]"
                        style={{ borderRadius: 9999 }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={hoverSpring}
                      />
                    )}
                  </AnimatePresence>
                  {/* glass pill on the active page, with a thin outline */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-foreground/25 bg-linear-to-b from-foreground/[0.14] to-foreground/[0.08] bg-clip-padding"
                      style={{ borderRadius: 9999 }}
                      transition={activeSpring}
                    />
                  )}
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Divider */}
          <div
            className="mx-2 hidden h-6 w-px shrink-0 bg-white/12 md:block"
            aria-hidden="true"
          />

          {/* Theme Switcher */}
          <div className="hidden shrink-0 items-center md:flex">
            <ThemeSwitch value={currentTheme} onChange={setTheme} />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-180 hover:bg-white/[0.06] hover:text-foreground md:hidden"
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
      </motion.nav>

      {/* Mobile Menu */}
      <div
        className={`nav-glass fixed left-1/2 top-[108px] z-50 flex w-full max-w-[90%] -translate-x-1/2 origin-top flex-col gap-3 rounded-3xl p-4 transition-all duration-200 md:hidden ${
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
              onClick={() => setIsOpen(false)}
              className="nav-link !rounded-xl !px-3 !py-2.5 !text-base"
              data-active={location.pathname.startsWith(href)}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="h-px w-full bg-white/10" aria-hidden="true" />

        <div className="flex items-center justify-between px-1">
          <span className="text-base text-muted-foreground">Theme</span>
          <ThemeSwitch value={currentTheme} onChange={setTheme} />
        </div>
      </div>
    </>
  );
};

export default Navbar;
