import { renderToReadableStream } from "react-dom/server";
import { MemoryRouter } from "react-router";
import AppShell from "./AppShell.tsx";
import { projects } from "./data/projects.ts";
import { slugify } from "./lib/slug.ts";

const SITE = "https://anishrajbanshi.com.np";
const HOME_TITLE = "Anish Rajbanshi | Cybersecurity & Networking Student";
const HOME_DESCRIPTION =
  "Anish Rajbanshi is a Cybersecurity and Networking student at Lincoln International College, Nepal. Projects, labs, IT skills, and contact.";

const projectRoutes = projects.map(
  (project) => `/projects/${slugify(project.name)}`,
);

export const prerenderRoutes: string[] = [
  "/",
  "/projects",
  "/contact",
  "/blogs",
  "/opensource",
  "/403",
  "/404",
  "/500",
  "/503",
  ...projectRoutes,
];

export const routeMeta: Record<
  string,
  { title: string; description: string; noindex?: boolean }
> = {
  "/": { title: HOME_TITLE, description: HOME_DESCRIPTION },
  "/projects": {
    title: "Projects | Anish Rajbanshi",
    description:
      "Cybersecurity, networking, and software projects by Anish Rajbanshi.",
  },
  "/contact": {
    title: "Contact | Anish Rajbanshi",
    description: "Get in touch with Anish Rajbanshi in Kathmandu, Nepal.",
  },
  "/blogs": {
    title: "Blogs | Anish Rajbanshi",
    description: "Notes from labs and projects by Anish Rajbanshi.",
  },
  "/opensource": {
    title: "Open Source Contributions | Anish Rajbanshi",
    description: "Open source contributions by Anish Rajbanshi.",
  },
  "/403": {
    title: "403 Forbidden | Anish Rajbanshi",
    description: "Access to this resource is forbidden.",
    noindex: true,
  },
  "/404": {
    title: "404 Not Found | Anish Rajbanshi",
    description: "The requested page could not be found.",
    noindex: true,
  },
  "/500": {
    title: "500 Server Error | Anish Rajbanshi",
    description: "An unexpected error occurred.",
    noindex: true,
  },
  "/503": {
    title: "503 Service Unavailable | Anish Rajbanshi",
    description: "This site is temporarily unavailable.",
    noindex: true,
  },
  ...Object.fromEntries(
    projects.map((project, index) => [
      projectRoutes[index],
      {
        title: `${project.name} | Anish Rajbanshi`,
        description: project.description,
      },
    ]),
  ),
};

export const siteUrl = SITE;

export async function render(url: string): Promise<string> {
  const stream = await renderToReadableStream(
    <MemoryRouter initialEntries={[url]}>
      <AppShell />
    </MemoryRouter>,
    {
      onError(error) {
        console.error("SSR render error:", error);
      },
    },
  );
  await stream.allReady;
  return new Response(stream).text();
}
