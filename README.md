<div align="center">

<h1 align="center">
  <img src="public/portfolio.svg" alt="AR monogram logo" width="60" align="absmiddle">
  Portfolio
</h1>

> Portfolio of Anish Rajbanshi, Cybersecurity & Networking student at Lincoln International College, Nepal. Built with React 19, Vite 8, Tailwind CSS v4, and TypeScript.

**Live at:** [anishrajbanshi.com.np](https://anishrajbanshi.com.np)

</div>

<p align="center">
  <img src="docs/hero-preview.png" alt="Anish Rajbanshi portfolio hero section" width="100%">
</p>

---

## Features

- **Hero:** Viewport-fitted intro with portrait, cycling focus-area headline, Kathmandu location, resume link, and scroll-down indicator.
- **Navbar:** Fixed full-width frosted-glass header with scroll-spy active links (`Home`, `Skills`, `Projects`, `Contact`), a mobile dropdown menu, and the name set in Amsterdam Handwriting.
- **Themes:** Defaults to the system color scheme with an animated day/night toggle using the View Transitions API for smooth cross-fades.
- **Sections:** Technologies, Projects, GitHub Activity, Education (`BCS.CSNT` at Lincoln International College, affiliated with Lincoln University College, Malaysia), interactive 3D Bookshelf (with a middle book open by default), Quotes, and Contact.
- **GitHub activity:** Last-year contribution graph and up to six repositories loaded from `/api/github`.
- **Content pages:** List and detail routes for projects, blogs, open source contributions, and contact details.
- **Safety & navigation:** External link confirmation dialog (`ExternalLinkGuard`) for outbound and `mailto:` links, plus a back-to-top button in the footer.
- **Status pages & error handling:** Custom `403`, `404`, `500`, and `503` pages with `noindex` metadata, a React `ErrorBoundary`, and Cloudflare Pages' native `dist/404.html`.

## Tech Stack

| Area                | Tools                                                                   |
| :------------------ | :---------------------------------------------------------------------- |
| Frontend            | React 19, TypeScript, Vite 8, React Router                              |
| Styling             | Tailwind CSS v4, shadcn/ui (`radix-ui`), `lucide-react`, `react-icons`  |
| Animation & theme   | Motion, `next-themes`, View Transitions API                             |
| Content & fonts     | `react-markdown`, `remark-gfm`, `@fontsource/lora`                      |
| Backend and hosting | Cloudflare Pages Functions (Bun locally), Cloudflare Pages              |
| Toolchain           | Bun 1.5+ (package manager, runtime, `bun check`, `bun lint`, `bun fmt`) |

## How GitHub Data Is Loaded

The browser requests `/api/github?username=<name>`. The shared runtime-agnostic handler in `api/github.ts` then fetches:

1. Contribution data from [github-contributions-api.jogruber.de](https://github-contributions-api.jogruber.de).
2. Repository data from the GitHub REST API, using `GITHUB_TOKEN` if it is set.

The token stays on the server. Successful responses send shared-cache headers for one hour to reduce upstream requests.

## Prerendering

At build time (`bun run build`), Vite builds both the client bundle (`dist/`) and the SSR bundle (`dist-ssr/`). Then `scripts/prerender.ts` renders every route listed in `src/entry-server.tsx` to static HTML (currently 17 routes):

- Home, `/projects`, `/contact`, `/blogs`, `/opensource`, and each project detail page
- Status pages (`/403`, `/404` → `dist/404.html`, `/500`, `/503`) with `<meta name="robots" content="noindex" />`

The client hydrates with `hydrateRoot` after preserving prerendered below-the-fold sections for lazy hydration. Chromium prerenders internal links via Speculation Rules.

## Local Development

### Prerequisites

- Bun 1.5.0 or later: <https://bun.com/docs/installation>

### Installation

```bash
git clone https://github.com/rajbanshianish677-bit/cool-portfolio.git
cd cool-portfolio
bun install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
GITHUB_TOKEN=your_github_personal_access_token
```

| Variable       | Required | Description                                                          |
| :------------- | :------- | :------------------------------------------------------------------- |
| `GITHUB_TOKEN` | No       | Raises the GitHub REST API limit from 60 to 5,000 requests per hour. |

### Running the Application

Start the frontend and the API together:

```bash
bun run dev
```

This runs the Vite dev server and the local API server in parallel. Vite forwards `/api` requests to port 3000. Without the API server, GitHub activity does not load. To run only the API: `bun run dev:api`.

### Scripts

| Command           | Action                                                           |
| :---------------- | :--------------------------------------------------------------- |
| `bun run dev`     | Start the Vite dev server and local API server in parallel       |
| `bun run dev:web` | Start only the Vite dev server                                   |
| `bun run dev:api` | Start only the local API server on port 3000                     |
| `bun run build`   | Type-check, build client + SSR bundles, and prerender all routes |
| `bun run preview` | Preview the production build                                     |
| `bun run check`   | Type-check with `bun check`                                      |
| `bun run lint`    | Lint with `bun lint`                                             |
| `bun run fmt`     | Format with `bun fmt`                                            |

## Project Structure

```text
├── api/                 # Shared runtime-agnostic GitHub data handler
├── functions/           # Cloudflare Pages Function for /api/github
├── public/              # Images, fonts, icons, favicon, robots.txt, sitemap.xml, _headers
├── scripts/             # Build-time prerender script (prerender.ts)
├── src/
│   ├── components/      # Sections, UI components, helpers, ErrorBoundary, ExternalLinkGuard
│   ├── data/            # Static data (projects, tech, socials, blogs, quotes, open source)
│   ├── lib/             # Utilities and hooks
│   ├── pages/           # Route pages including StatusPage (403/404/500/503)
│   ├── providers/       # Theme provider
│   ├── AppShell.tsx     # Layout shell, routes, error boundary, external link guard
│   ├── entry-server.tsx # SSR entry, prerender route list, and page metadata
│   └── index.css        # Global styles, Tailwind v4 config, and animations
├── server.ts            # Local API server for development (Bun.serve)
└── vite.config.ts       # Vite and API proxy configuration
```

## Deployment

Cloudflare Pages:

1. Push the code to GitHub.
2. Create a Pages project connected to the repository.
3. Set build command `bun run build` and output directory `dist`.
4. Optionally, add `GITHUB_TOKEN` as an environment variable for the Pages Function.
5. Deploy. `functions/api/github.ts` serves `/api/github`, `dist/404.html` handles missing routes, and `public/_headers` sets cache headers for assets and media.

Alternatively, build locally and run `bunx wrangler pages deploy dist`.

---

###### Credit: [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio)

<div align="center">
  <sub>
    Thanks for stopping by. <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Bear.png" alt="Bear" width="30" height="30" />
  </sub>
</div>
