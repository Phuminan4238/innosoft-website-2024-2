import { STRAPI_URL, attrs } from "@/lib/strapi";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v) => (typeof v === "string" ? v.trim() : "");

/** Prefer a mid-size Strapi format (originals are ~2000px) for cards and badges. */
function photoUrl(media) {
  let m = media?.data !== undefined ? media.data : media;
  if (Array.isArray(m)) m = m[0];
  const a = m?.attributes || m;
  if (!a) return null;
  const f = a.formats || {};
  const url = f.medium?.url || f.small?.url || f.large?.url || a.url;
  if (!url) return null;
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

/**
 * Flatten a Strapi `teams` entry into the plain shape the Teams page uses.
 * Every field is optional; nothing here throws on missing data.
 */
export function normalizeMember(entry) {
  const a = attrs(entry);
  const th = [clean(a.name_th), clean(a.surname_th)].filter(Boolean).join(" ");
  const en = [clean(a.name_en), clean(a.surname_en)].filter(Boolean).join(" ");
  const descTh = clean(a.description_th);
  const descEn = clean(a.description_en);

  // Production data sometimes stores the email in description_* — use it as the
  // email fallback and never show it as a bio.
  const email =
    clean(a.email) || [descEn, descTh].find((d) => EMAIL_RE.test(d)) || "";
  const bio =
    clean(a.bio_en) ||
    [descTh, descEn].find((d) => d && !EMAIL_RE.test(d)) ||
    "";

  return {
    id: entry?.id ?? `${th || en}-${a.order ?? ""}`,
    name: th || en || "ชื่อ นามสกุล",
    nameEn: en,
    position: clean(a.position),
    tag: clean(a.tag),
    category: clean(a.category).toLowerCase(),
    email,
    bio,
    photo: photoUrl(a.uploadfiles),
    links: {
      linkedin: clean(a.linkedin_url),
      github: clean(a.github_url),
      facebook: clean(a.facebook_url),
      instagram: clean(a.instagram_url),
      website: clean(a.website_url),
    },
  };
}
