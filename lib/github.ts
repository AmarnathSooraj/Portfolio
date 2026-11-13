const FALLBACK_USERNAME = "AmarnathSooraj";

/**
 * Public GitHub identity, safe to use in both server and client components.
 * Configure it in `.env.local` with `NEXT_PUBLIC_GITHUB_USERNAME`.
 */
export const GITHUB_USERNAME =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME?.trim() || FALLBACK_USERNAME;

export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export const GITHUB_HANDLE = `@${GITHUB_USERNAME}`;
