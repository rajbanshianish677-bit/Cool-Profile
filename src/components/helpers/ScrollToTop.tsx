import { useEffect, useLayoutEffect, useRef } from "react";
import { NavigationType, useLocation, useNavigationType } from "react-router";
import { navState } from "@/lib/navState";

// How far each page was scrolled (remembered per history entry)
const positions = new Map<string, number>();

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function ScrollToTop() {
  const location = useLocation();
  const navType = useNavigationType();
  const keyRef = useRef(location.key);

  // We handle scroll restoration ourselves; the browser's version fought with the scroll-to-top
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Remember the scroll position of the page being viewed
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        positions.set(keyRef.current, window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Runs before the browser paints, so there is no visible scrolling
  useIsoLayoutEffect(() => {
    keyRef.current = location.key;

    // Opening a new page: jump to the top instantly
    if (navType !== NavigationType.Pop) {
      navState.hasNavigated = true;

      // Section links: jump to the target and keep it aligned while lazy
      // sections above finish hydrating, stopping as soon as the user scrolls.
      const hash = location.hash.slice(1);
      if (hash) {
        const id = decodeURIComponent(hash);
        const margin =
          parseFloat(getComputedStyle(document.documentElement).fontSize) * 6;
        const started = performance.now();
        let raf = 0;
        let stopped = false;
        const stop = () => {
          if (stopped) return;
          stopped = true;
          cancelAnimationFrame(raf);
          window.removeEventListener("wheel", stop);
          window.removeEventListener("touchstart", stop);
          window.removeEventListener("pointerdown", stop);
          window.removeEventListener("keydown", stop);
        };
        window.addEventListener("wheel", stop, { passive: true });
        window.addEventListener("touchstart", stop, { passive: true });
        window.addEventListener("pointerdown", stop, { passive: true });
        window.addEventListener("keydown", stop);

        const go = () => {
          if (stopped) return;
          const align = (el: Element) => {
            const top = el.getBoundingClientRect().top;
            if (Math.abs(top - margin) > 1) {
              el.scrollIntoView({ behavior: "instant", block: "start" });
            }
          };
          if (id === "home") {
            if (window.scrollY > 0) {
              window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            }
          } else {
            const target = document.getElementById(id);
            if (target) {
              align(target);
            } else {
              const slot = document.querySelector(
                `[data-slot-html="${CSS.escape(id)}"]`,
              );
              if (slot) align(slot);
            }
          }
          if (performance.now() - started < 1500) {
            raf = requestAnimationFrame(go);
          } else {
            stop();
          }
        };
        raf = requestAnimationFrame(go);
        return stop;
      }

      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return undefined;
    }

    // Back / forward: return to the exact spot, instantly.
    // Keep trying briefly in case the page is still growing (lazy sections).
    const target = positions.get(location.key) ?? 0;
    let raf = 0;
    let stopped = false;
    const stop = () => {
      stopped = true;
    };
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);

    const started = performance.now();
    const restore = () => {
      if (stopped) return;
      window.scrollTo({ top: target, left: 0, behavior: "instant" });
      const done = Math.abs(window.scrollY - target) < 2;
      if (!done && performance.now() - started < 1500) {
        raf = requestAnimationFrame(restore);
      }
    };
    restore();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [location.key, navType]);

  return null;
}
