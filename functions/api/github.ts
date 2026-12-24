import { githubHandler } from "../../api/github.ts";

// Cloudflare Pages Function for /api/github.
export const onRequestGet = ({
  request,
  env,
}: {
  request: Request;
  env: { GITHUB_TOKEN?: string };
}) => githubHandler(request, env.GITHUB_TOKEN);
