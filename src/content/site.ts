/**
 * Site-wide URLs and contact details.
 *
 * Every URL is read from a NEXT_PUBLIC_* env var (inlined at build time) and
 * defaults to the final pavankumar.work address. Never hard-code a vercel.app
 * URL here: set the env var in Vercel instead.
 */

function cleanUrl(value: string | undefined, fallback: string): string {
  const v = value?.trim();
  if (!v) return fallback;
  if (!/^https?:\/\//i.test(v)) return fallback;
  return v.replace(/\/+$/, "");
}

function optionalHttpsUrl(value: string | undefined): string | null {
  const v = value?.trim();
  if (!v || !/^https:\/\//i.test(v)) return null;
  return v;
}

function optionalEmail(value: string | undefined): string | null {
  const v = value?.trim();
  if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return null;
  return v;
}

export const siteUrls = {
  portfolio: cleanUrl(process.env.NEXT_PUBLIC_PORTFOLIO_URL, "https://pavankumar.work"),
  ui: cleanUrl(process.env.NEXT_PUBLIC_UI_URL, "https://ui.pavankumar.work"),
  portal: cleanUrl(process.env.NEXT_PUBLIC_PORTAL_URL, "https://portal.pavankumar.work"),
  taskflow: cleanUrl(process.env.NEXT_PUBLIC_TASKFLOW_URL, "https://taskflow.pavankumar.work"),
} as const;

export const githubProfile = "https://github.com/pavansrinivasmamidala";
export const sourceRepo = `${githubProfile}/pavankumar-portfolio`;

/**
 * Contact links. GitHub is always shown; email and LinkedIn only when their
 * env vars are set. No phone number, no city.
 */
export function getContact(
  env: Record<string, string | undefined> = {
    NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    NEXT_PUBLIC_LINKEDIN_URL: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  },
) {
  return {
    github: githubProfile,
    email: optionalEmail(env.NEXT_PUBLIC_CONTACT_EMAIL),
    linkedin: optionalHttpsUrl(env.NEXT_PUBLIC_LINKEDIN_URL),
  };
}

export function hostOf(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}
