# Agent Rules

These rules are mandatory. If a task conflicts with one, stop and ask.

## Stack

Bun 1.5+, React 19, Vite 8, Tailwind CSS v4, TypeScript, deployed to Cloudflare Pages with prerendered HTML and a Cloudflare Pages Function for `/api/github`.

Existing approved packages (from `package.json`):

- **Core / routing:** `react`, `react-dom`, `react-router`
- **Styling / UI:** `tailwindcss`, `@tailwindcss/vite`, `@tailwindcss/typography`, `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `react-icons`
- **Motion / theme / fonts / markdown:** `motion`, `next-themes`, `@fontsource/lora`, `react-markdown`, `remark-gfm`
- **Dev / build:** `vite`, `@vitejs/plugin-react`, `@types/bun`, `@types/react`, `@types/react-dom`

Any new dependency needs approval first. Say what it does and why the existing packages or Bun/Web built-ins cannot do it.

## Use built-ins and existing tooling

| Need                     | Use                                                                     | Do not add                       |
| ------------------------ | ----------------------------------------------------------------------- | -------------------------------- |
| Local API server         | `Bun.serve` (`server.ts`, port 3000)                                    | Express, Hono, Fastify           |
| Production API           | Cloudflare Pages Function (`functions/api/github.ts` → `api/github.ts`) | Node server frameworks           |
| Build / dev / SSR bundle | Vite (`vite.config.ts`, `bunx --bun vite build`)                        | webpack, esbuild, Rollup configs |
| Types, format, lint      | `bun check`, `bun fmt`, `bun lint` (`bunfig.toml`)                      | `tsc`, Prettier, ESLint          |
| Tests                    | `bun test` (no test files exist yet)                                    | Jest, Vitest                     |
| Env, files               | `.env` (`Bun.env` / Pages `env`), `Bun.file`                            | `dotenv`                         |
| HTTP client              | `fetch`                                                                 | `axios`                          |

Use `bun` as the only package manager. Commit `bun.lock`.

## No assumptions

- Read the relevant code before changing it.
- Unclear requirement, data shape, or behavior: ask. Do not guess.
- Unsure about an API: check the installed package or official docs. Do not rely on memory.
- Never invent files, functions, env variables, or results.

## No overengineering

- Build only what was asked, with the smallest change that fully solves it.
- No abstraction until the same logic is needed three times.
- No speculative options, wrappers, layers, or config.
- Follow existing patterns. No unrelated refactors.

## Prerendering and hydration

- Routes are prerendered to static HTML at build time, not rendered per request:
  1. `bunx --bun vite build` builds client assets into `dist/`.
  2. `bunx --bun vite build --ssr src/entry-server.tsx --outDir dist-ssr` builds the SSR bundle.
  3. `bun scripts/prerender.ts` runs `render(url)` from `src/entry-server.tsx` (`renderToReadableStream` + `MemoryRouter`, awaits `stream.allReady`) and writes `dist/<route>/index.html`.
- When adding a route, register it in `prerenderRoutes` and `routeMeta` in `src/entry-server.tsx` as well as the router.
- Hydrate with `hydrateRoot` in `src/main.tsx` after `captureSlots()` snapshots prerendered section HTML. Never use `createRoot`.
- Server and first client render must match. No `window`, `document`, `Date.now()`, or `Math.random()` during render; guard browser-only work in `useEffect` / `useLayoutEffect`.
- Keep `<Suspense>` for lazy-loaded chunks only (as in `src/AppShell.tsx`).
- Static content lives in `src/data/`. Live client data (GitHub stats) is fetched from `/api/github`.
- Never include secrets in client bundles or prerendered HTML.
- No React Server Components (`rsc: false` in `components.json`) or `"use server"`.

## API handlers

- Keep shared handlers in `api/` runtime-agnostic (Web Standard `Request`, `Response`, `fetch`) so they run identically on Bun (`server.ts`) and Cloudflare Pages Functions (`functions/api/`).
- Return appropriate HTTP status codes and cache headers. Never leak upstream tokens or raw errors to clients.

## TypeScript

- Follow the existing project-reference setup: `tsconfig.app.json` (`src/`, `"types": ["vite/client"]`) and `tsconfig.bun.json` (`vite.config.ts`, `api`, `functions`, `server.ts`, `"types": ["bun"]`). Keep `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `noFallthroughCasesInSwitch`, and `verbatimModuleSyntax` enabled.
- Note: neither tsconfig currently sets `"strict": true`; write strict-style code in new and edited files anyway, and do not loosen compiler options.
- No `any`, `@ts-ignore`, or new non-null `!`. Avoid `as`.
- Treat external input (requests, env, API responses) as `unknown` and validate it before use.
- Use the `@/` path alias for `src/` imports.

## React and Tailwind

- Function components. Derive values during render instead of syncing state.
- Semantic, accessible HTML.
- Tailwind CSS v4 utilities first. CSS-first config in `src/index.css` (`@import "tailwindcss";`, `@theme inline`). No `tailwind.config.js`.
- CSS is compiled by `@tailwindcss/vite`. No CDN, no CSS-in-JS.
- Follow `components.json` (`shadcn/ui`, `radix-nova` style, `lucide` icons) and use `cn` from `@/lib/utils`.
- Leave `src/data/blogs/*.md` frontmatter formatting untouched (`bunfig.toml` ignores them because `src/data/blog.ts` parses frontmatter line by line).

## Safety

- Keep `GITHUB_TOKEN` and any other secrets server-side (`Bun.env` locally, Cloudflare Pages `env` in production).
- Escape interpolated HTML/metadata strings (see `esc()` in `scripts/prerender.ts`).
- No `dangerouslySetInnerHTML` with user or untrusted data (only `PrerenderSlot.tsx` uses it to preserve build-time prerendered HTML).
- Ask before deleting data or force pushing.

## Before saying "done"

Run after the last edit, in this order:

```sh
bun fmt --no-script
bun lint --no-script
bun check --no-script
bun run build          # type-checks, builds client + SSR bundles, prerenders all routes
bun test               # if tests exist
```

- `--no-script` runs Bun's built-in tool even if `package.json` has a script with the same name.
- Fix every error and rerun. Never disable a rule or delete a test to pass.
- For route or UI changes, verify the changed page's prerendered `dist/<route>/index.html` contains the expected content and check via `bun run preview` (or dev server) that there are no hydration errors.
- Report what changed, what was run, and anything not verified.
