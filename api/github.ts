export default {
  async fetch(req: Request) {
    if (req.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    const username =
      new URL(req.url).searchParams.get("username")?.trim() ?? "";

    if (!username) {
      return Response.json({ error: "Missing username" }, { status: 400 });
    }

    try {
      const authHeaders: Record<string, string> = {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      };
      const githubToken = Bun.env.GITHUB_TOKEN;
      if (githubToken) {
        authHeaders["Authorization"] = `Bearer ${githubToken}`;
      }

      // Both requests start at the same time (was one after the other), so a cold start waits half as long
      const [contribRes, reposRes] = await Promise.all([
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
        ),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&per_page=20`,
          { headers: authHeaders },
        ).catch(() => null),
      ]);

      if (!contribRes.ok) {
        throw new Error(`Contributions API error: ${contribRes.status}`);
      }

      const contribJson = (await contribRes.json()) as {
        contributions: Array<{
          date: string;
          count: number;
          level: 0 | 1 | 2 | 3 | 4;
        }>;
      };

      let repos: Array<{
        name: string;
        count: number;
        href: string;
        avatarUrl?: string;
      }> = [];

      if (reposRes && reposRes.ok) {
        const reposJson = (await reposRes.json()) as Array<{
          name: string;
          stargazers_count: number;
          html_url: string;
          owner?: { avatar_url?: string };
          fork: boolean;
          archived: boolean;
        }>;

        repos = reposJson
          .filter((r) => !r.fork && !r.archived)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6)
          .map((r) => {
            const avatar = r.owner?.avatar_url;
            return {
              name: r.name,
              count: r.stargazers_count,
              href: r.html_url,
              // ask GitHub for a 64px image instead of 460px (shown at 24px)
              avatarUrl: avatar
                ? `${avatar}${avatar.includes("?") ? "&" : "?"}s=64`
                : undefined,
            };
          });
      }

      return Response.json(
        {
          contributions: contribJson.contributions ?? [],
          repos,
        },
        {
          headers: {
            "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400",
          },
        },
      );
    } catch (err) {
      console.error("github api error:", err);
      return Response.json(
        { error: "Failed to fetch GitHub data" },
        { status: 500 },
      );
    }
  },
};
