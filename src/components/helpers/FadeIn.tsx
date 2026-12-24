import {
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { NavigationType, useNavigationType } from "react-router";
import { navState } from "@/lib/navState";

interface FadeInProps extends HTMLAttributes<HTMLDivElement> {
  delay?: number;
  duration?: number;
  yOffset?: number;
  children?: ReactNode;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.5,
  yOffset = 20,
  className,
  style,
  ...props
}: FadeInProps) {
  const navType = useNavigationType();
  // Coming back with the back/forward button: show the content at once, no entrance animation.
  // (The very first page load is also "POP", so we only skip after the first in-app navigation.)
  const skip = navType === NavigationType.Pop && navState.hasNavigated;
  const ref = useRef<HTMLDivElement>(null);
  // Start visible so prerendered HTML is readable without JS.
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (skip) return;
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;
    setShown(false);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "-40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [skip]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translateY(${yOffset}px)`,
        transition: skip
          ? undefined
          : `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
