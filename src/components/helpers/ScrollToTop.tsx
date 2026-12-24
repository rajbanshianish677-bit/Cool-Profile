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
