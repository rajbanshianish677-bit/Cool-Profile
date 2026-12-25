import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import { ThemeProvider } from "./providers/theme-provider.tsx";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import ScrollToTop from "./components/helpers/ScrollToTop.tsx";
import ExternalLinkGuard from "./components/ExternalLinkGuard.tsx";
import ClickEffect from "./components/ClickEffect.tsx";
import ErrorBoundary from "./components/ErrorBoundary.tsx";
import { projects } from "./data/projects.ts";
import { slugify } from "./lib/slug.ts";
import App from "./App.tsx";

const STATIC_TITLES: Record<string, string> = {
  "/": "Anish Rajbanshi | Cybersecurity & Networking Student",
  "/projects": "Projects | Anish Rajbanshi",
  "/contact": "Contact | Anish Rajbanshi",
  "/blogs": "Blogs | Anish Rajbanshi",
  "/opensource": "Open Source Contributions | Anish Rajbanshi",
  "/403": "403 Forbidden | Anish Rajbanshi",
  "/500": "500 Server Error | Anish Rajbanshi",
  "/503": "503 Service Unavailable | Anish Rajbanshi",
};

const RouteTitle = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const known = STATIC_TITLES[pathname];
    if (known) {
      document.title = known;
      return;
    }
    if (pathname.startsWith("/projects/")) {
      const slug = pathname.slice("/projects/".length);
      const match = projects.find((project) => slugify(project.name) === slug);
      document.title = match
        ? `${match.name} | Anish Rajbanshi`
        : "404 Not Found | Anish Rajbanshi";
      return;
    }
    if (pathname.startsWith("/blogs/") || pathname.startsWith("/opensource/")) {
      return;
    }
    document.title = "404 Not Found | Anish Rajbanshi";
  }, [pathname]);
  return null;
};

const StatusPage = lazy(() => import("./pages/StatusPage.tsx"));

const SiteBackground = lazy(() => import("./components/SiteBackground.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const Projects = lazy(() => import("./pages/Projects.tsx"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const BlogDetail = lazy(() => import("./pages/BlogDetail.tsx"));
const OpenSource = lazy(() => import("./pages/OpenSource.tsx"));
const OpenSourceDetail = lazy(() => import("./pages/OpenSourceDetail.tsx"));

const AppShell = () => {
  const { pathname } = useLocation();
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
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <div className="flex flex-col min-h-screen text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        {showBg && (
          <Suspense fallback={null}>
            <SiteBackground />
          </Suspense>
        )}
        <Navbar />
        <ScrollToTop />
        <RouteTitle />
        <ClickEffect />
        <ExternalLinkGuard />
        <div className="flex-1">
          <ErrorBoundary key={pathname}>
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
                <Route path="/403" element={<StatusPage status={403} />} />
                <Route path="/500" element={<StatusPage status={500} />} />
                <Route path="/503" element={<StatusPage status={503} />} />
                <Route path="*" element={<StatusPage status={404} />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </div>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default AppShell;
