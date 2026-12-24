import github from "./api/github.ts";

// Local API server for development. Vite proxies /api to port 3000.
Bun.serve({ port: 3000, fetch: github.fetch });
console.log("API listening on http://localhost:3000");
