import { githubHandler } from "../../api/github.ts";

export default async (request: Request) => {
  return githubHandler(request, process.env.GITHUB_TOKEN);
};

export const config = {
  path: "/api/github",
};
