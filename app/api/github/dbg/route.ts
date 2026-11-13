import { GITHUB_USERNAME } from "@/lib/github";

export async function GET() {
  const now = new Date();
  const from = new Date(now);
  from.setFullYear(from.getFullYear() - 1);
  const url = `https://github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/contributions?from=${from.toISOString().slice(0,10)}&to=${now.toISOString().slice(0,10)}`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-contributions)", Accept: "text/html" }, next: { revalidate: 3600 } });
  const html = await res.text();

  const levels = new Map<string, number>();
  const cellPattern =
    /data-date="(\d{4}-\d{2}-\d{2})"[^>]*?data-level="(\d)"/g;
  let match: RegExpExecArray | null;
  while ((match = cellPattern.exec(html)) !== null) {
    levels.set(match[1], Number(match[2]));
  }

  const tipPattern =
    /<tool-tip[^>]*>\s*(?:(\d+)\s+contribution|No contributions) on ([A-Za-z]+ \d{1,2}(?:st|nd|rd|th)?)\.?\s*<\/tool-tip>/g;
  let tips = 0;
  while ((match = tipPattern.exec(html)) !== null) tips++;

  const totalMatch = html.match(
    /js-contribution-activity-description[^>]*>\s*([\d,]+)\s*contributions/
  );

  return Response.json({
    levels: levels.size,
    tips,
    total: totalMatch ? totalMatch[1] : null,
    totalMatchFound: !!totalMatch,
  });
}
