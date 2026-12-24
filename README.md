<div align="center">

<h1 align="center">
  <img src="public/portfolio.svg" alt="logo" width="60" align="absmiddle">
  Portfolio
</h1>

> Portfolio of Anish Rajbanshi, Cybersecurity & Networking student at Lincoln International College, Nepal. Built with React, Vite, and TypeScript, with pages for projects and contact details.

**Live at:** [anishrajbanshi.com.np](https://anishrajbanshi.com.np)

</div>

---

## Features

- **Navbar:** Floating frosted-glass bar with dashed borders and a pill-shaped menu on mobile. The name is set in Amsterdam Handwriting.
- **GitHub activity:** Contribution graph for the last year and up to six repositories
- **Content pages:** List and detail pages for projects and contact details.
- **Themes:** System, light, and dark modes.
- **Motion:** Fade-in sections and smooth scrolling.

## Tech Stack

| Area                | Tools                                                              |
| :------------------ | :----------------------------------------------------------------- |
| Frontend            | React 19, TypeScript, Vite                                         |
| Styling             | Tailwind CSS 4, shadcn/ui                                          |
| Animation           | Motion, Lenis                                                      |
| Routing             | React Router                                                       |
| Content             | react-markdown, remark-gfm                                         |
| Backend and hosting | Cloudflare Pages Functions (Bun locally), Cloudflare Pages         |
| Toolchain           | Bun (package manager, runtime, `bun check`, `bun lint`, `bun fmt`) |

## How GitHub Data Is Loaded

The browser requests `/api/github?username=<name>`. The function in `api/github.ts` then fetches:

1. Contribution data from [github-contributions-api.jogruber.de](https://github-contributions-api.jogruber.de).
2. Repository data from the GitHub REST API, using `GITHUB_TOKEN` if it is set.

The token stays on the server. Successful responses send shared-cache headers for one hour to reduce upstream requests.

## Prerendering

Every route is prerendered to static HTML at build time (`scripts/prerender.ts`), then hydrated on the client. Below-the-fold home sections keep their prerendered HTML and hydrate lazily when they scroll into view. Hovering a link prefetches the route chunk, and Chromium prerenders internal links via Speculation Rules.

## Local Development

### Prerequisites

- Bun 1.5.0 or later: <https://bun.com/docs/installation>

### Installation

```bash
git clone https://github.com/rajbanshianish677-bit/portfolio-obsidian.git
cd Portfolio-obsidian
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

| Command           | Action                                  |
| :---------------- | :-------------------------------------- |
| `bun run dev`     | Start the development server            |
| `bun run dev:api` | Start the local API server on port 3000 |
| `bun run build`   | Type-check and build for production     |
| `bun run preview` | Preview the production build            |
| `bun run check`   | Type-check with `bun check`             |
| `bun run lint`    | Lint with `bun lint`                    |
| `bun run fmt`     | Format with `bun fmt`                   |

## Project Structure

```
├── api/                 # GitHub data handler (Vercel + shared logic)
├── functions/           # Cloudflare Pages Function for /api/github
├── public/              # Images, fonts, icons, resume PDFs, _headers
├── src/
│   ├── components/      # UI components
│   ├── data/            # Projects, blog posts, tech, social links
│   ├── features/        # Theme toggle
│   ├── lib/             # Utilities
│   ├── pages/           # Route pages
│   ├── providers/       # Theme provider
│   └── index.css        # Global styles and Tailwind configuration
├── server.ts            # Local API server for development (Bun.serve)
├── vercel.json          # Bun version, install/build commands, rewrites for API and client-side routes
└── vite.config.ts       # Vite and API proxy configuration
```

## Deployment

Cloudflare Pages:

1. Push the code to GitHub.
2. Create a Pages project connected to the repository.
3. Set build command `bun run build` and output directory `dist`.
4. Optionally, add `GITHUB_TOKEN` as an environment variable for the Pages Function.
5. Deploy. `functions/api/github.ts` serves `/api/github`, and `public/_headers` sets cache headers for assets and media.

Alternatively, build locally and run `bunx wrangler pages deploy dist`.

---

###### Credit: [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio)

<div align="center">
  <sub>
    Thanks for stopping by. <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Bear.png" alt="Bear" width="30" height="30" />
  </sub>
</div>
