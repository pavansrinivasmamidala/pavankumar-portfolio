import { NextResponse, type NextRequest } from "next/server";
import { projectSlugs } from "@/content/slugs";

const known = new Set<string>(projectSlugs);

/**
 * With Cache Components, a page streams its prerendered shell (HTTP 200)
 * before notFound() can run. Checking the slug here, before streaming
 * starts, makes unknown case studies a real 404 instead of a soft one.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!known.has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/work/:slug",
};
