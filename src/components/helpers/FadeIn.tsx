import { motion, type HTMLMotionProps, type Variants } from "motion/react";
import { NavigationType, useNavigationType } from "react-router";
import { navState } from "@/lib/navState";

interface FadeInProps extends HTMLMotionProps<"div"> {
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function FadeIn({
  children,
  delay = 0,
  duration,
  yOffset,
  className,
  ...props
}: FadeInProps) {
  const navType = useNavigationType();
  // Coming back with the back/forward button: show the content at once, no entrance animation.
  // (The very first page load is also "POP", so we only skip after the first in-app navigation.)
  const skip = navType === NavigationType.Pop && navState.hasNavigated;

  const customVariants: Variants = {
    hidden: {
      opacity: 0,
      y: yOffset ?? 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay,
        duration: duration ?? 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <motion.div
      variants={customVariants}
      initial={skip ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
