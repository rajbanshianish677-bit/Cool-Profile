const loaders: Record<string, () => Promise<unknown>> = {
  "/projects": () => import("@/pages/Projects"),
  "/projects/:slug": () => import("@/pages/ProjectDetail"),
  "/contact": () => import("@/pages/Contact"),
  "/blogs": () => import("@/pages/Blog"),
  "/blogs/:slug": () => import("@/pages/BlogDetail"),
  "/opensource": () => import("@/pages/OpenSource"),
  "/opensource/:slug": () => import("@/pages/OpenSourceDetail"),
};

// Warm the route chunk (and route HTML via speculation rules) on hover.
export function prefetchRoute(path: string) {
  let loader = loaders[path];
  if (!loader && path.startsWith("/projects/"))
    loader = loaders["/projects/:slug"];
  else if (!loader && path.startsWith("/blogs/"))
    loader = loaders["/blogs/:slug"];
  else if (!loader && path.startsWith("/opensource/"))
    loader = loaders["/opensource/:slug"];
  void loader?.();
}
