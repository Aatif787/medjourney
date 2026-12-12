import { reportError } from "./error-reporting";

/**
 * Runs a public list loader and, if the database can't be reached, returns an empty result
 * marked `unavailable` instead of throwing. Why: a paused or unreachable Supabase project
 * should leave the site readable and the contact channels usable, not show a 500 page.
 * Use only for list pages; detail pages must still 404 on a missing slug.
 */
export async function safeLoad<T extends object>(
  load: () => Promise<T>,
  fallback: T,
  where: string,
): Promise<T & { unavailable?: boolean }> {
  try {
    return await load();
  } catch (error) {
    try {
      reportError(error, { boundary: `safe_load:${where}` });
    } catch {
      /* reporting must never break the page */
    }
    return { ...fallback, unavailable: true };
  }
}
