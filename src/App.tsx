import Hero from "./components/Hero";
import SkillSection from "./components/SkillSection";
import { FadeIn } from "./components/helpers/FadeIn";
import { lazy, Suspense } from "react";
import QuoteSection from "./components/QuoteSection";

const ProjectSection = lazy(() => import("./components/ProjectSection"));
const OpenSourceSection = lazy(() => import("./components/OpenSourceSection"));
const BlogSection = lazy(() => import("./components/BlogSection"));
const BookshelfSection = lazy(() => import("./components/BookshelfSection"));
const Stats = lazy(() => import("./components/Stats"));

const App = () => {
  return (
    <div className="min-h-screen text-foreground flex flex-col relative">
      <div className="relative z-10 flex flex-col flex-1">
        <main className="pt-5 mx-auto flex w-full max-w-[770px] flex-col gap-16 px-5 pb-20 overflow-hidden">
          <Hero />
          <Suspense
            fallback={
              <div className="h-40 animate-pulse bg-muted/20 rounded-xl" />
            }
          >
            <FadeIn>
              <Stats />
            </FadeIn>
          </Suspense>
          <Suspense
            fallback={
              <div className="h-40 animate-pulse bg-muted/20 rounded-xl" />
            }
          >
            <FadeIn yOffset={0} duration={0.3}>
              <OpenSourceSection />
            </FadeIn>
          </Suspense>
          <Suspense
            fallback={
              <div className="h-40 animate-pulse bg-muted/20 rounded-xl" />
            }
          >
            <FadeIn yOffset={0} duration={0.3}>
              <ProjectSection />
            </FadeIn>
          </Suspense>
          <Suspense
            fallback={
              <div className="h-40 animate-pulse bg-muted/20 rounded-xl" />
            }
          >
            <FadeIn yOffset={0} duration={0.3}>
              <BlogSection />
            </FadeIn>
          </Suspense>
          <FadeIn>
            <SkillSection />
          </FadeIn>
          <Suspense
            fallback={
              <div className="h-64 animate-pulse bg-muted/20 rounded-xl" />
            }
          >
            <FadeIn>
              <BookshelfSection />
            </FadeIn>
          </Suspense>
          <Suspense
            fallback={
              <div className="h-24 animate-pulse bg-muted/20 rounded-xl" />
            }
          >
            <FadeIn>
              <QuoteSection />
            </FadeIn>
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default App;
