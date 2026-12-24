import { quotes } from "@/data/quote";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import "@fontsource/lora/400-italic.css";

const QuoteSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const current = quotes[index];

  return (
    <>
      {/* Separator */}
      <div className="mx-6 mt-8 border-t border-border/60" aria-hidden="true" />

      <section
        id="quotes"
        className="flex flex-col items-center gap-2 px-6 pt-12"
      >
        {/* Quote Container */}
        <div className="mx-auto flex min-h-24 w-full max-w-xl items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <p
                className="text-center text-base text-pretty italic text-muted-foreground md:text-lg"
                style={{ fontFamily: "'Lora', serif" }}
              >
                &ldquo;{current.text}&rdquo;
              </p>
              {current.author && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.35 }}
                  className="mt-3 text-right text-base italic text-muted-foreground"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  &mdash; {current.author}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default QuoteSection;
