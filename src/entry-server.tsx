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
  ...projectRoutes,
];

export const routeMeta: Record<string, { title: string; description: string }> =
  {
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
