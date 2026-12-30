import { SERVER_API_URL } from "@/lib/api";
import { SITE_URL, SITEMAP_ROUTES } from "@/lib/site";

const urlTag = (loc, lastmod) =>
  `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;

export async function getServerSideProps({ res }) {
  let projects = [];
  try {
    const r = await fetch(`${SERVER_API_URL}/api/projects?fields[0]=updatedAt&pagination[pageSize]=500`);
    projects = (await r.json()).data || [];
  } catch (e) {
    console.error("sitemap: failed to fetch projects", e);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  ...SITEMAP_ROUTES.map((p) => urlTag(`${SITE_URL}${p}`)),
  ...projects.map((p) => urlTag(`${SITE_URL}/project/${p.id}`, p.attributes?.updatedAt?.slice(0, 10))),
].join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.write(xml);
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
