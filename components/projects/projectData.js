import { attrs, mediaUrl } from "@/lib/strapi";

export const PROJECT_CATEGORIES = ["All", "rCloud", "Design", "Development", "Training"];
export const PROJECTS_PER_PAGE = 9;

export const FALLBACK_COVER = "/img/projects/cover-apss-2023.png";
export const FALLBACK_CLIENT_LOGO = "/img/projects/kmutt-logo.svg";

/** Figma card copy (4:2804) — shown only when Strapi returns no projects at all. */
export const FALLBACK_PROJECTS = [
  {
    id: null,
    name: "Asia Pacific Symposium on Safety (APSS 2023)",
    category: "Development",
    description:
      'ภาควิชาวิศวกรรมเคมี ได้จัดงานประชุมวิชาการ "Asia Pacific Symposium on Safety " จึงได้จัดทำเว็บไซต์สำหรับการส่งบทคัดย่อ/บทความ กำหนดผู้รีวิว และอัพเดตสถานะ',
    cover: FALLBACK_COVER,
    clientLogo: FALLBACK_CLIENT_LOGO,
  },
];

/** Flatten a Strapi project entry into the plain props the list card needs. */
export function toCard(entry) {
  const a = attrs(entry);
  return {
    id: entry?.id ?? null,
    name: a.name || "",
    category: a.category || "",
    description: a.description || "",
    cover: mediaUrl(a.uploadfiles, FALLBACK_COVER),
    clientLogo: mediaUrl(a.client_logo, null),
  };
}

/** Strapi component lists may arrive as arrays or be missing entirely. */
export const list = (v) => (Array.isArray(v) ? v : []);

/** Thai-friendly date ("15 ม.ค. 2567"); UTC so server and client render identically. */
export function formatThaiDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export function formatRange(start, end) {
  const s = formatThaiDate(start);
  const e = formatThaiDate(end);
  if (s && e) return `${s} – ${e}`;
  if (s) return `${s} – ปัจจุบัน`;
  return e;
}
