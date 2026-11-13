import { NextResponse } from "next/server";
import { GITHUB_USERNAME } from "@/lib/github";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN?.trim();
const CACHE_TTL = 60 * 60 * 1000;

type CacheEntry = {
  expires: number;
  data: unknown;
};

const cache = new Map<string, CacheEntry>();

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type Payload = {
  total: number;
  weeks: ContributionDay[][];
  range: {
    from: string;
    to: string;
  };
};

const GRAPHQL_QUERY = `
  query Contributions($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const GRAPHQL_LEVELS: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function parseAttributes(tag: string) {
  const attributes: Record<string, string> = {};
  const pattern = /([a-zA-Z-]+)="([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(tag)) !== null) {
    attributes[match[1]] = match[2];
  }
  return attributes;
}

function stripTags(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function rangeOf(days: ContributionDay[]) {
  return {
    from: days[0]?.date ?? "",
    to: days[days.length - 1]?.date ?? "",
  };
}

/** Preferred source: the GitHub GraphQL API, authenticated with GITHUB_TOKEN. */
async function fetchFromGraphQL(token: string): Promise<Payload> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-contributions",
    },
    body: JSON.stringify({
      query: GRAPHQL_QUERY,
      variables: { login: GITHUB_USERNAME },
    }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL responded with ${res.status}`);
  }

  const json = (await res.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions: number;
            weeks: {
              contributionDays: {
                date: string;
                contributionCount: number;
                contributionLevel: string;
              }[];
            }[];
          };
        };
      };
    };
    errors?: { message: string }[];
  };

  const calendar =
    json.data?.user?.contributionsCollection?.contributionCalendar;

  if (json.errors?.length || !calendar?.weeks?.length) {
    throw new Error(
      json.errors?.[0]?.message ?? "GitHub GraphQL returned no calendar"
    );
  }

  const weeks = calendar.weeks
    .map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: GRAPHQL_LEVELS[day.contributionLevel] ?? 0,
      }))
    )
    .filter((week) => week.length > 0);

  const days = weeks.flat();

  return {
    total:
      calendar.totalContributions ??
      days.reduce((sum, day) => sum + day.count, 0),
    weeks,
    range: rangeOf(days),
  };
}

/** Fallback: scrape the public contribution calendar (no token required). */
async function fetchFromHtml(): Promise<Payload> {
  const res = await fetch(
    `https://github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/contributions`,
    {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; portfolio-contributions)",
        Accept: "text/html",
      },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`GitHub responded with ${res.status}`);
  }

  const html = await res.text();

  // GitHub renders one <tool-tip> per day, linked to the day cell by its `for` id.
  // Reading the count from there keeps the hover label truthful.
  const counts = new Map<string, number>();
  const tooltipPattern =
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let tooltip: RegExpExecArray | null;
  while ((tooltip = tooltipPattern.exec(html)) !== null) {
    const label = stripTags(tooltip[2]);
    const amount = label.match(/(\d+)\s+contributions?/);
    counts.set(tooltip[1], amount ? Number(amount[1]) : 0);
  }

  // `contribution-day-component-<weekday>-<week>` encodes GitHub's own grid:
  // seven weekday rows across week columns, so we can rebuild it exactly.
  const weeks: ContributionDay[][] = [];
  const dayPattern =
    /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g;
  let cell: RegExpExecArray | null;
  while ((cell = dayPattern.exec(html)) !== null) {
    const attrs = parseAttributes(cell[0]);
    const date = attrs["data-date"];
    const id = attrs.id;
    if (!date || !id) continue;

    const level = Number(attrs["data-level"] ?? 0);
    const position = id.match(/contribution-day-component-(\d+)-(\d+)/);
    if (!position) continue;

    const weekday = Number(position[1]);
    const week = Number(position[2]);

    while (weeks.length <= week) weeks.push([]);
    weeks[week][weekday] = {
      date,
      level,
      count: counts.get(id) ?? 0,
    };
  }

  const filledWeeks = weeks
    .map((week) => week.filter((day): day is ContributionDay => Boolean(day)))
    .filter((week) => week.length > 0)
    .map((week) => week.sort((a, b) => a.date.localeCompare(b.date)));

  if (filledWeeks.length === 0) {
    throw new Error("Could not parse contribution data");
  }

  const days = filledWeeks.flat();

  const description = html.match(
    /id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/
  );
  const parsedTotal = description
    ? stripTags(description[1]).match(/([\d,]+)\s+contributions?/)
    : null;

  return {
    total: parsedTotal
      ? Number(parsedTotal[1].replace(/,/g, ""))
      : days.reduce((sum, day) => sum + day.count, 0),
    weeks: filledWeeks,
    range: rangeOf(days),
  };
}

export async function GET() {
  const cached = cache.get(GITHUB_USERNAME);
  if (cached && cached.expires > Date.now()) {
    return NextResponse.json(cached.data, {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  }

  let payload: Payload;

  try {
    if (GITHUB_TOKEN) {
      try {
        payload = await fetchFromGraphQL(GITHUB_TOKEN);
      } catch (error) {
        // A missing scope or expired token should not break the graph.
        console.warn(
          "GitHub GraphQL unavailable, falling back to public calendar:",
          error instanceof Error ? error.message : error
        );
        payload = await fetchFromHtml();
      }
    } else {
      payload = await fetchFromHtml();
    }
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to reach GitHub",
      },
      { status: 502 }
    );
  }

  cache.set(GITHUB_USERNAME, {
    expires: Date.now() + CACHE_TTL,
    data: payload,
  });

  return NextResponse.json(payload, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
