import Hero from "./components/Hero";
import { FadeIn } from "./components/helpers/FadeIn";
import { PrerenderSlot } from "./components/helpers/PrerenderSlot";
import {
  lazy,
  Suspense,
  type ComponentType,
  type LazyExoticComponent,
} from "react";

const loadStats = () => import("./components/Stats");
const loadEducation = () => import("./components/EducationSection");
const loadProjects = () => import("./components/ProjectSection");
const loadSkills = () => import("./components/SkillSection");
const loadBookshelf = () => import("./components/BookshelfSection");
const loadQuotes = () => import("./components/QuoteSection");
const loadContact = () => import("./components/ContactSection");

type LazyComponent = LazyExoticComponent<ComponentType>;

const serverOnly = import.meta.env.SSR;
let ServerStats: LazyComponent;
let ServerEducation: LazyComponent;
let ServerProjects: LazyComponent;
let ServerSkills: LazyComponent;
let ServerBookshelf: LazyComponent;
let ServerQuotes: LazyComponent;
let ServerContact: LazyComponent;
if (serverOnly) {
  ServerStats = lazy(loadStats);
  ServerEducation = lazy(loadEducation);
  ServerProjects = lazy(loadProjects);
  ServerSkills = lazy(loadSkills);
  ServerBookshelf = lazy(loadBookshelf);
  ServerQuotes = lazy(loadQuotes);
  ServerContact = lazy(loadContact);
}

const skeleton = (height: string) => (
  <div
    aria-busy="true"
    className={`${height} rounded-(--r-card) border border-foreground/10 bg-foreground/[0.04] motion-safe:animate-pulse`}
  />
);

const offscreen = "content-visibility-auto contain-intrinsic-480";

const App = () => {
  if (serverOnly) {
    return (
      <div className="min-h-screen text-foreground flex flex-col relative">
        <div className="relative z-10 flex flex-col flex-1">
          <main
            id="main-content"
            className="mx-auto flex w-full max-w-[820px] flex-col gap-16 px-5 pb-20 overflow-x-clip"
          >
            <Hero />
            <PrerenderSlot
              id="skills"
              className={offscreen}
              loader={loadSkills}
            >
              <Suspense fallback={skeleton("h-40")}>
                <FadeIn>
                  <ServerSkills />
                </FadeIn>
              </Suspense>
            </PrerenderSlot>
            <PrerenderSlot
              id="projects"
              className={offscreen}
              loader={loadProjects}
            >
              <Suspense fallback={skeleton("h-40")}>
                <FadeIn yOffset={0} duration={0.3}>
                  <ServerProjects />
                </FadeIn>
              </Suspense>
            </PrerenderSlot>
            <PrerenderSlot id="stats" className={offscreen} loader={loadStats}>
              <Suspense fallback={skeleton("h-40")}>
                <FadeIn>
                  <ServerStats />
                </FadeIn>
              </Suspense>
            </PrerenderSlot>
            <PrerenderSlot
              id="education"
              className={offscreen}
              loader={loadEducation}
            >
              <Suspense fallback={skeleton("h-24")}>
                <FadeIn>
                  <ServerEducation />
                </FadeIn>
              </Suspense>
            </PrerenderSlot>
            <PrerenderSlot
              id="bookshelf"
              className={offscreen}
              loader={loadBookshelf}
            >
              <Suspense fallback={skeleton("h-64")}>
                <FadeIn>
                  <ServerBookshelf />
                </FadeIn>
              </Suspense>
            </PrerenderSlot>
            <PrerenderSlot
              id="quotes"
              className={offscreen}
              loader={loadQuotes}
            >
              <Suspense fallback={skeleton("h-24")}>
                <FadeIn>
                  <ServerQuotes />
                </FadeIn>
              </Suspense>
            </PrerenderSlot>
            <PrerenderSlot
              id="contact"
              className={offscreen}
              loader={loadContact}
            >
              <Suspense fallback={skeleton("h-40")}>
                <FadeIn>
                  <ServerContact />
                </FadeIn>
              </Suspense>
            </PrerenderSlot>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-foreground flex flex-col relative">
      <div className="relative z-10 flex flex-col flex-1">
        <main
          id="main-content"
          className="mx-auto flex w-full max-w-[820px] flex-col gap-16 px-5 pb-20 overflow-x-clip"
        >
          <Hero />
          <PrerenderSlot
            id="skills"
            className={offscreen}
            loader={loadSkills}
            placeholder={skeleton("h-40")}
          />
          <PrerenderSlot
            id="projects"
            className={offscreen}
            loader={loadProjects}
            placeholder={skeleton("h-40")}
          />
          <PrerenderSlot
            id="stats"
            className={offscreen}
            loader={loadStats}
            placeholder={skeleton("h-40")}
          />
          <PrerenderSlot
            id="education"
            className={offscreen}
            loader={loadEducation}
            placeholder={skeleton("h-24")}
          />
          <PrerenderSlot
            id="bookshelf"
            className={offscreen}
            loader={loadBookshelf}
            placeholder={skeleton("h-64")}
          />
          <PrerenderSlot
            id="quotes"
            className={offscreen}
            loader={loadQuotes}
            placeholder={skeleton("h-24")}
          />
          <PrerenderSlot
            id="contact"
            className={offscreen}
            loader={loadContact}
            placeholder={skeleton("h-40")}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
