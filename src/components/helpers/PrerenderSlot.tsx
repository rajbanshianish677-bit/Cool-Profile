import {
  type ComponentType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { capturedSlots } from "@/lib/slots";
import { FadeIn } from "./FadeIn";

type SlotLoader = () => Promise<{ default: ComponentType }>;

interface PrerenderSlotProps {
  id: string;
  className?: string;
  /** Server-rendered section children (SSR build only). */
  children?: ReactNode;
  /** Client-only fade wrapper around hydrated section. */
  fade?: boolean;
  /** Placeholder shown on client-side navigation before the section loads. */
  placeholder?: ReactNode;
  loader: SlotLoader;
}

// Server: renders the real section into the HTML.
// Client: keeps that prerendered HTML opaque (zero hydration work) until the
// slot nears the viewport, then replaces it with the hydrated React section.
export function PrerenderSlot({
  id,
  className,
  children,
  fade = false,
  placeholder = null,
  loader,
}: PrerenderSlotProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [Comp, setComp] = useState<ComponentType | null>(null);
  const [captured] = useState(() => capturedSlots[id]);

  useEffect(() => {
    if (Comp) return;
    const el = ref.current;
    if (!el) return;
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      void loader().then((mod) => setComp(() => mod.default));
    };
    if (typeof IntersectionObserver === "undefined") {
      load();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: "450px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [Comp, loader]);

  if (Comp) {
    return (
      <div ref={ref} className={className} data-slot-html={id}>
        {fade ? (
          <FadeIn>
            <Comp />
          </FadeIn>
        ) : (
          <Comp />
        )}
      </div>
    );
  }

  if (children) {
    return (
      <div ref={ref} className={className} data-slot-html={id}>
        {children}
      </div>
    );
  }

  if (captured !== undefined) {
    return (
      <div
        ref={ref}
        className={className}
        data-slot-html={id}
        dangerouslySetInnerHTML={{ __html: captured }}
      />
    );
  }

  return (
    <div ref={ref} className={className} data-slot-html={id}>
      {placeholder}
    </div>
  );
}
