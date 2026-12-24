import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "react-activity-calendar/tooltips.css";
import App from "./App.tsx";
import { ThemeProvider } from "./providers/theme-provider.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "./components/Navbar.tsx";
import ScrollToTop from "./components/helpers/ScrollToTop.tsx";
import Footer from "./components/Footer.tsx";
import ObsidianBackground from "./components/ObsidianBackground.tsx";
import { Analytics } from "@vercel/analytics/react";

// Pages are downloaded on demand...
const loadBlog = () => import("./pages/Blog.tsx");
const loadProjects = () => import("./pages/Projects.tsx");
const loadProjectDetail = () => import("./pages/ProjectDetail.tsx");
const loadContact = () => import("./pages/Contact.tsx");
const loadBlogDetail = () => import("./pages/BlogDetail.tsx");
const loadOpenSource = () => import("./pages/OpenSource.tsx");
const loadOpenSourceDetail = () => import("./pages/OpenSourceDetail.tsx");

const Blog = lazy(loadBlog);
const Projects = lazy(loadProjects);
const ProjectDetail = lazy(loadProjectDetail);
const Contact = lazy(loadContact);
const BlogDetail = lazy(loadBlogDetail);
const OpenSource = lazy(loadOpenSource);
const OpenSourceDetail = lazy(loadOpenSourceDetail);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider delayDuration={200}>
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen text-foreground">
            <ObsidianBackground />
            <Navbar />
            <div className="flex-1">
              <Suspense fallback={null}>
                <Routes>
                  <Route path="/" element={<App />} />
                  <Route path="/blogs" element={<Blog />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/:slug" element={<ProjectDetail />} />
                  <Route path="/opensource" element={<OpenSource />} />
                  <Route
                    path="/opensource/:slug"
                    element={<OpenSourceDetail />}
                  />
                  <Route path="/blogs/:slug" element={<BlogDetail />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </Suspense>
            </div>
            <Footer />
            <Analytics />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
);

// ...but once the home page is shown and the browser is idle, the small pages are fetched quietly,
// so clicking a button opens the next page instantly. (The big blog-post page is left out on purpose.)
const preloadPages = () => {
  [
    loadBlog,
    loadProjects,
    loadProjectDetail,
    loadContact,
    loadOpenSource,
    loadOpenSourceDetail,
  ].forEach((load) => {
    load();
  });
};
if ("requestIdleCallback" in window) {
  window.requestIdleCallback(preloadPages, { timeout: 5000 });
} else {
  setTimeout(preloadPages, 3000);
}
