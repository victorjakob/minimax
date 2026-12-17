import "server-only";
import { cache } from "react";
import { DEFAULT_CONTENT, CONTENT_KEYS } from "./defaults";
import { CONTENT_SCHEMAS } from "./schema";
import { withDefaults } from "./merge";

export const CONTENT_TAG = "content";
export const contentTag = (key) => `${CONTENT_TAG}:${key}`;

// Reads one area of the site from Supabase. Pages stay static: the result is cached
// until an admin saves (which revalidates the tag) or, as a safety net, for an hour.
async function fetchSaved(key) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !apiKey) return null;
  try {
    const res = await fetch(
      `${url}/rest/v1/minimax_content?key=eq.${encodeURIComponent(key)}&select=data`,
      {
        headers: { apikey: apiKey },
        next: { tags: [CONTENT_TAG, contentTag(key)], revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) {
      console.error(`Content "${key}": Supabase answered ${res.status}`);
      return null;
    }
    const rows = await res.json();
    return rows[0]?.data ?? null;
  } catch (e) {
    console.error(`Content "${key}": could not reach Supabase`, e);
    return null;
  }
}

export const getContent = cache(async (key) => {
  if (!CONTENT_KEYS.includes(key))
    throw new Error(`Unknown content key: ${key}`);
  const defaults = DEFAULT_CONTENT[key];
  const saved = await fetchSaved(key);
  if (!saved) return defaults;
  // Upgrade the old menu default once. New saves include appDetails,
  // so an editor can still deliberately link back to the home section.
  if (
    key === "settings" &&
    !saved.links?.appDetails &&
    saved.links?.navApp?.href === "/#appid"
  ) {
    saved.links.navApp.href = "/app";
  }
  const parsed = CONTENT_SCHEMAS[key].safeParse(withDefaults(defaults, saved));
  if (!parsed.success) {
    console.error(
      `Content "${key}" in the database is invalid, showing defaults`,
      parsed.error.issues,
    );
    return defaults;
  }
  return parsed.data;
});
