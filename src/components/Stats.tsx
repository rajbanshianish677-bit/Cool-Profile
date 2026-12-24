import * as React from "react";
import { cn } from "@/lib/utils";

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type Contribution = {
  date: string;
  count: number;
  level: ContributionLevel;
};

type Repo = {
  name: string;
  count: number;
  href: string;
  avatarUrl?: string;
};

type GithubApiResponse = {
  contributions?: Contribution[];
  repos?: Array<{
    name: string;
    count: number;
    href: string;
    avatarUrl?: string;
  }>;
  error?: string;
};

const CELL = 11;
const GAP = 3;
const WEEKS = 53;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const LEVEL_OPACITY: Record<ContributionLevel, number> = {
  0: 1,
  1: 0.3,
  2: 0.52,
  3: 0.76,
  4: 1,
};

function emptyDays(): Contribution[] {
  const today = new Date();
  return Array.from({ length: WEEKS * 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (WEEKS * 7 - 1 - i));
    return {
      date: date.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    };
  });
}

function toWeeks(days: Contribution[]): Contribution[][] {
  const weeks: Contribution[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

function monthLabels(weeks: Contribution[][]) {
  const firstMonth = (w: Contribution[] | undefined) =>
    w?.[0]?.date.slice(5, 7);
  const labels: Array<{ index: number; name: string }> = [];
  let start = 0;
  for (let i = 1; i <= weeks.length; i++) {
    if (i < weeks.length && firstMonth(weeks[i]) === firstMonth(weeks[start])) {
      continue;
    }
    if (i === weeks.length || i - start >= 3) {
      const name = MONTHS[Number(firstMonth(weeks[start])) - 1];
      if (name) labels.push({ index: start, name });
    }
    start = i;
  }
  return labels;
}

function useGitHubUser(login: string) {
  const [state, setState] = React.useState<{
    contributions?: Contribution[];
    repos?: Repo[];
    error?: boolean;
  }>({});

  React.useEffect(() => {
    let active = true;
    fetch(`/api/github?username=${encodeURIComponent(login)}`)
      .then(async (res) => {
        const json = (await res
          .json()
          .catch(() => null)) as GithubApiResponse | null;
        if (!res.ok || !json) {
          throw new Error(json?.error || `HTTP error ${res.status}`);
        }
        return json;
      })
      .then((json) => {
        if (!active) return;
        if (
          json.error ||
          !Array.isArray(json.contributions) ||
          json.contributions.length === 0
        ) {
          setState({ error: true });
          return;
        }
        setState({
          contributions: json.contributions,
          repos: Array.isArray(json.repos) ? json.repos : [],
        });
      })
      .catch(() => {
        if (active) setState({ error: true });
      });
    return () => {
      active = false;
    };
  }, [login]);

  return state;
}

function ActivityGrid({
  contributions,
  label,
}: {
  contributions: Contribution[];
  label: string;
}) {
  const weeks = toWeeks(contributions);
  const width = weeks.length * (CELL + GAP) - GAP;
  const height = 16 + 7 * (CELL + GAP) - GAP;
  const labels = monthLabels(weeks);

  return (
    <svg
      role="img"
      aria-label={label}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="block max-w-none"
    >
      {labels.map(({ index, name }) => (
        <text
          key={`${index}-${name}`}
          x={index * (CELL + GAP)}
          y={10}
          fontSize={11}
          fontWeight={500}
          fill="var(--muted-foreground)"
        >
          {name}
        </text>
      ))}
      {weeks.map((week, wi) =>
        week.map((day, di) => (
          <rect
            key={`${wi}-${di}`}
            x={wi * (CELL + GAP)}
            y={16 + di * (CELL + GAP)}
            width={CELL}
            height={CELL}
            rx={2.5}
            fill={
              day.level === 0
                ? "var(--github-cell-empty)"
                : `var(--github-level-${day.level})`
            }
            opacity={day.level === 0 ? 1 : LEVEL_OPACITY[day.level]}
          />
        )),
      )}
    </svg>
  );
}

const Stats = ({
  username = "rajbanshianish677-bit",
  className,
}: {
  username?: string;
  className?: string;
}) => {
  const { contributions, repos, error } = useGitHubUser(username);
  const days = React.useMemo(
    () => (contributions?.length ? contributions : emptyDays()),
    [contributions],
  );
  const total = React.useMemo(
    () => days.reduce((sum, day) => sum + day.count, 0),
    [days],
  );
  const year = Number(days.at(-1)?.date.slice(0, 4)) || null;
  const heading = `${total} contributions${year ? ` in ${year}` : ""}`;

  return (
    <section id="stats" className="w-full space-y-4">
      <p className="section-title">GitHub Activity</p>
      <div
        data-slot="github-activity"
        className={cn(
          "glass relative isolate max-w-full overflow-hidden rounded-(--r-card) p-4 text-foreground",
          className,
        )}
      >
        {error && !contributions ? (
          <p className="px-1 py-2 text-[13px] text-muted-foreground">
            Couldn't load GitHub activity.{" "}
            <a
              className="underline underline-offset-2 hover:text-foreground"
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
          </p>
        ) : (
          <>
            <p className="mb-3 px-1 text-[13px] font-normal text-foreground">
              {total} contributions{year ? ` in ${year}` : ""}
            </p>
            <div className="w-full overflow-hidden">
              <ActivityGrid contributions={days} label={heading} />
            </div>
            {repos && repos.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 border-t border-foreground/10 pt-3">
                {repos.slice(0, 6).map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {repo.avatarUrl && (
                      <img
                        src={repo.avatarUrl}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                        className="size-5 rounded-full object-cover"
                      />
                    )}
                    <span>{repo.name}</span>
                    <span className="tabular-nums">★ {repo.count}</span>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Stats;
