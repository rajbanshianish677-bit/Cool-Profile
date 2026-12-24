import { githubHandler } from "./api/github.ts";

// Local API server for development. Vite proxies /api to port 3000.
Bun.serve({
  port: 3000,
  fetch: (req) => githubHandler(req, Bun.env.GITHUB_TOKEN),
});
console.log("API listening on http://localhost:3000");
