import { renderToReadableStream } from "react-dom/server";
import { MemoryRouter } from "react-router";
import AppShell from "./AppShell.tsx";
import { blogs } from "./data/blog.ts";
import { openSourceProjects } from "./data/opensource.ts";
import { DEFAULT_PROJECT_IMAGE, projects } from "./data/projects.ts";
import { socials } from "./data/socials.ts";
import { skillRows } from "./data/tech.ts";
import { slugify } from "./lib/slug.ts";

// Update this single constant when deploying to a different domain.
const SITE = "https://anishrajbanshi.com.np";
const PERSON_ID = `${SITE}/#person`;
const HOME_TITLE = "Anish Rajbanshi | Cybersecurity & Networking Student";
const HOME_DESCRIPTION =
  "Anish Rajbanshi is a Cybersecurity and Networking student at Lincoln International College, Nepal. Projects, labs, IT skills, and contact.";

export interface RouteMeta {
  title: string;
  description: string;
  ogType?: "website" | "profile" | "article";
  noindex?: boolean;
  priority?: string;
  changefreq?: "weekly" | "monthly";
  jsonLd?: Record<string, unknown>[];
}

const sameAs = socials
  .filter((social) => social.href.startsWith("https://"))
  .map((social) => social.href);

const email = socials
  .find((social) => social.href.startsWith("mailto:"))
  ?.href.replace(/^mailto:/, "");

const allSkills = Array.from(
  new Set(skillRows.flatMap((row) => row.items.map((item) => item.name))),
);

const personSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Anish Rajbanshi",
  url: `${SITE}/`,
  image: `${SITE}/images/anish.webp`,
  jobTitle: "Cybersecurity & Networking Student",
  description:
    "Bachelor of Computer Science in Network Technology & Cyber Security (Hons) student in Kathmandu, Nepal. Focused on cybersecurity, networking, Linux labs, and software.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  affiliation: [
    {
      "@type": "CollegeOrUniversity",
      name: "Lincoln International College",
      url: "https://licnepal.edu.np",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Lincoln University College",
      url: "https://www.lincoln.edu.my/",
    },
  ],
  knowsAbout: [
    "Cybersecurity",
    "Networking",
    "Ethical Hacking",
    "Penetration Testing",
    "Cyber Law",
    "Linux",
    ...allSkills,
  ],
  sameAs,
  ...(email ? { email } : {}),
};

const breadcrumb = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: item.url,
  })),
});

const projectRoutes = projects.map(
  (project) => `/projects/${slugify(project.name)}`,
);

const pageUrl = (route: string) =>
  `${SITE}${route === "/" ? "/" : `${route}/`}`;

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

export const routeMeta: Record<string, RouteMeta> = {
  "/": {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    ogType: "profile",
    priority: "1.00",
    changefreq: "weekly",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: `${SITE}/`,
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
        mainEntity: { "@id": PERSON_ID },
      },
      personSchema,
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        url: `${SITE}/`,
        name: "Anish Rajbanshi",
        description: HOME_DESCRIPTION,
        author: { "@id": PERSON_ID },
        inLanguage: "en",
      },
    ],
  },
  "/projects": {
    title: "Projects | Anish Rajbanshi",
    description:
      "Cybersecurity, networking, and software projects by Anish Rajbanshi.",
    priority: "0.80",
    changefreq: "monthly",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        url: pageUrl("/projects"),
        name: "Projects | Anish Rajbanshi",
        description:
          "Cybersecurity, networking, and software projects by Anish Rajbanshi.",
        author: { "@id": PERSON_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: project.name,
            description: project.description,
            url: pageUrl(projectRoutes[idx]),
          })),
        },
      },
      breadcrumb([
        { name: "Home", url: `${SITE}/` },
        { name: "Projects", url: pageUrl("/projects") },
      ]),
    ],
  },
  "/contact": {
    title: "Contact | Anish Rajbanshi",
    description: "Get in touch with Anish Rajbanshi in Kathmandu, Nepal.",
    priority: "0.80",
    changefreq: "monthly",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        url: pageUrl("/contact"),
        name: "Contact | Anish Rajbanshi",
        description: "Get in touch with Anish Rajbanshi in Kathmandu, Nepal.",
        mainEntity: { "@id": PERSON_ID },
      },
      personSchema,
      breadcrumb([
        { name: "Home", url: `${SITE}/` },
        { name: "Contact", url: pageUrl("/contact") },
      ]),
    ],
  },
  "/blogs": {
    title: "Blogs | Anish Rajbanshi",
    description: "Notes from labs and projects by Anish Rajbanshi.",
    noindex: blogs.length === 0,
    priority: "0.60",
    changefreq: "weekly",
  },
  "/opensource": {
    title: "Open Source Contributions | Anish Rajbanshi",
    description: "Open source contributions by Anish Rajbanshi.",
    noindex: openSourceProjects.length === 0,
    priority: "0.60",
    changefreq: "monthly",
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
    projects.map((project, index) => {
      const route = projectRoutes[index];
      const url = pageUrl(route);
      return [
        route,
        {
          title: `${project.name} | Anish Rajbanshi`,
          description: project.description,
          priority: "0.64",
          changefreq: "monthly" as const,
          jsonLd: [
            {
              "@context": "https://schema.org",
              "@type": "SoftwareSourceCode",
              name: project.name,
              description: project.about,
              url,
              codeRepository: project.githubLink,
              image: `${SITE}${project.imgSrc || DEFAULT_PROJECT_IMAGE}`,
              programmingLanguage: project.techStack.map((t) => t.name),
              author: { "@id": PERSON_ID },
            },
            breadcrumb([
              { name: "Home", url: `${SITE}/` },
              { name: "Projects", url: pageUrl("/projects") },
              { name: project.name, url },
            ]),
          ],
        },
      ];
    }),
  ),
};

export const siteUrl = SITE;

export function buildLlmsTxt(): string {
  const lines: string[] = [
    "# Anish Rajbanshi",
    "",
    "> Cybersecurity & Networking student (BCS.CSNT) and aspiring security researcher based in Kathmandu, Nepal. Open to internships and learning opportunities.",
    "",
    `- Website: ${SITE}/`,
    ...(email ? [`- Email: ${email}`] : []),
    "- Location: Kathmandu, Nepal",
    "- Resume: https://drive.google.com/file/d/1gyUcGHVT9PLOx939w_IJ2ShPmy-aRtPo/view?usp=drivesdk",
    ...socials
      .filter((s) => s.href.startsWith("https://"))
      .map((s) => `- ${s.name}: ${s.href}`),
    "",
    "## Education",
    "",
    "- **Bachelor of Computer Science in Network Technology & Cyber Security (Hons)** (BCS.CSNT), Nov 2025 – Present",
    "  - Institution: Lincoln International College, Kathmandu, Nepal (https://licnepal.edu.np)",
    "  - Affiliated with: Lincoln University College, Malaysia (https://www.lincoln.edu.my/)",
    "  - Focus: Network Protocols, System Administration, Secure Network Design, Encryption, Intrusion Detection, Ethical Hacking, Penetration Testing, Cyber Risk Management, Cyber Law, Legal Issues.",
    "",
    "## Technical Skills",
    "",
    ...skillRows.map(
      (row) =>
        `- **${row.category}**: ${row.items.map((item) => item.name).join(", ")}`,
    ),
    "",
    "## Projects",
    "",
    ...projects.flatMap((project, idx) => [
      `- [${project.name}](${pageUrl(projectRoutes[idx])}): ${project.description}`,
      `  - Tech: ${project.techStack.map((t) => t.name).join(", ")}`,
      `  - Source: ${project.githubLink}`,
      ...(project.liveLink !== project.githubLink
        ? [`  - Live: ${project.liveLink}`]
        : []),
    ]),
    "",
    "## Key Pages",
    "",
    `- [Home](${SITE}/): Overview, skills, featured projects, education, bookshelf, and contact`,
    `- [Projects](${pageUrl("/projects")}): Full list of cybersecurity, networking, and software projects`,
    `- [Contact](${pageUrl("/contact")}): Direct contact and social links`,
    "",
  ];
  return lines.join("\n");
}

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
