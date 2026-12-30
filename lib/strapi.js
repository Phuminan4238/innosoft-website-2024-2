// Shared Strapi (v4) helpers for the 2027 redesign.
// All new fields are optional: every page must render with sensible fallbacks
// until the backend schema (backend-redesign branch) is deployed and filled in.

import { SERVER_API_URL } from "@/lib/api";

export const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "https://innosoft.kmutt.ac.th";

/** Fetch `/api/<path>` and return the parsed JSON, or `fallback` on any error. */
export async function fetchStrapi(path, fallback = { data: null }) {
  // Server-side requests go straight to Strapi; browsers use the public URL.
  const base = typeof window === "undefined" ? SERVER_API_URL : STRAPI_URL;
  try {
    const res = await fetch(`${base}/api/${path.replace(/^\//, "")}`);
    if (!res.ok) return fallback;
    return await res.json();
  } catch (err) {
    console.error(`[strapi] ${path}:`, err?.message || err);
    return fallback;
  }
}

/**
 * Resolve a Strapi media field (single or multiple, v4 shape) to an absolute URL.
 * Accepts `{ data: { attributes: { url } } }`, `{ data: [...] }`, or `{ url }`.
 */
export function mediaUrl(media, fallback = null) {
  if (!media) return fallback;
  let m = media.data !== undefined ? media.data : media;
  if (Array.isArray(m)) m = m[0];
  const url = m?.attributes?.url || m?.url;
  if (!url) return fallback;
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

/** Shorthand for `entry.attributes` that also tolerates flat objects. */
export const attrs = (entry) => entry?.attributes || entry || {};
