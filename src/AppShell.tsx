import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "./providers/theme-provider.tsx";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import ScrollToTop from "./components/helpers/ScrollToTop.tsx";
import App from "./App.tsx";

const SiteBackground = lazy(() => import("./components/SiteBackground.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const Projects = lazy(() => import("./pages/Projects.tsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const BlogDetail = lazy(() => import("./pages/BlogDetail.tsx"));
const OpenSource = lazy(() => import("./pages/OpenSource.tsx"));
const OpenSourceDetail = lazy(() => import("./pages/OpenSourceDetail.tsx"));

const AppShell = () => {
  // Render Analytics only outside local preview (its script is served by Vercel).
  const [isLocal, setIsLocal] = useState(true);
  useEffect(() => {
    setIsLocal(["localhost", "127.0.0.1"].includes(window.location.hostname));
  }, []);

  // Decorative canvas rain mounts after the first idle period, off the critical path.
  const [showBg, setShowBg] = useState(false);
  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setShowBg(true), {
        timeout: 1200,
      });
      return () => window.cancelIdleCallback(id);
    }
    const id = globalThis.setTimeout(() => setShowBg(true), 300);
    return () => globalThis.clearTimeout(id);
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="flex flex-col min-h-screen text-foreground">
        {showBg && (
          <Suspense fallback={null}>
            <SiteBackground />
          </Suspense>
        )}
        <Navbar />
        <ScrollToTop />
        <div className="flex-1">
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<App />} />
              <Route path="/blogs" element={<Blog />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/opensource" element={<OpenSource />} />
              <Route path="/opensource/:slug" element={<OpenSourceDetail />} />
              <Route path="/blogs/:slug" element={<BlogDetail />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
        {!isLocal && <Analytics />}
      </div>
    </ThemeProvider>
  );
};

export default AppShell;
