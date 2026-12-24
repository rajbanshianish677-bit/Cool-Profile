import Hero from "./components/Hero";
import { FadeIn } from "./components/helpers/FadeIn";
import { Deferred } from "./components/helpers/Deferred";
import { lazy, Suspense } from "react";

const ProjectSection = lazy(() => import("./components/ProjectSection"));
const BookshelfSection = lazy(() => import("./components/BookshelfSection"));
const SkillSection = lazy(() => import("./components/SkillSection"));
const QuoteSection = lazy(() => import("./components/QuoteSection"));
const Stats = lazy(() => import("./components/Stats"));

const skeleton = (height: string) => (
  <div className={`${height} rounded-xl bg-muted/10`} />
);

const App = () => {
  return (
    <div className="min-h-screen text-foreground flex flex-col relative">
      <div className="relative z-10 flex flex-col flex-1">
        <main className="pt-5 mx-auto flex w-full max-w-[770px] flex-col gap-16 px-5 pb-20 overflow-hidden">
          <Hero />
          <Deferred placeholder={skeleton("h-40")}>
            <Suspense fallback={skeleton("h-40")}>
              <FadeIn>
                <Stats />
              </FadeIn>
            </Suspense>
          </Deferred>
          <Deferred placeholder={skeleton("h-40")}>
            <Suspense fallback={skeleton("h-40")}>
              <FadeIn yOffset={0} duration={0.3}>
                <ProjectSection />
              </FadeIn>
            </Suspense>
          </Deferred>
          <Deferred placeholder={skeleton("h-40")}>
            <Suspense fallback={skeleton("h-40")}>
              <FadeIn>
                <SkillSection />
              </FadeIn>
            </Suspense>
          </Deferred>
          <Deferred placeholder={skeleton("h-64")}>
            <Suspense fallback={skeleton("h-64")}>
              <FadeIn>
                <BookshelfSection />
              </FadeIn>
            </Suspense>
          </Deferred>
          <Deferred placeholder={skeleton("h-24")}>
            <Suspense fallback={skeleton("h-24")}>
              <FadeIn>
                <QuoteSection />
              </FadeIn>
            </Suspense>
          </Deferred>
        </main>
      </div>
    </div>
  );
};

export default App;
