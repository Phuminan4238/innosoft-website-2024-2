// pages/index.js — Landing (Figma 4:3260)
import NavBar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomeHero from "@/components/home/HomeHero";
import HomeServices, { FALLBACK_SERVICES, toAnchor } from "@/components/home/HomeServices";
import HomeProjects, { FALLBACK_PROJECT_IMAGES } from "@/components/home/HomeProjects";
import HomeIsap from "@/components/home/HomeIsap";
import HomeContactCta from "@/components/home/HomeContactCta";
import { fetchStrapi, mediaUrl, attrs } from "@/lib/strapi";

const PROJECT_LIMIT = 6;

/** Try the redesign query first; fall back to a query the current production schema accepts. */
async function fetchFirst(paths) {
  for (const path of paths) {
    const res = await fetchStrapi(path, null);
    if (Array.isArray(res?.data)) return res.data;
  }
  return [];
}

export async function getServerSideProps() {
  const [serviceRows, projectRows, clientRows] = await Promise.all([
    fetchFirst(["services?populate=uploadfiles&sort=order:asc", "services?populate=uploadfiles"]),
    fetchFirst([
      `projects?populate[0]=uploadfiles&populate[1]=client_logo&sort=publishedAt:desc&pagination[pageSize]=${PROJECT_LIMIT}`,
      `projects?populate=uploadfiles&sort=publishedAt:desc&pagination[pageSize]=${PROJECT_LIMIT}`,
    ]),
    fetchFirst(["clients?populate=uploadfiles"]),
  ]);

  const services = serviceRows
    .map((row) => {
      const a = attrs(row);
      const key = toAnchor(a.category || a.topic);
      const fb = FALLBACK_SERVICES[key] || {};
      const name = a.topic || fb.name || a.category || "";
      return {
        id: row.id ?? null,
        order: typeof a.order === "number" ? a.order : null,
        category: a.category || a.topic || "",
        name,
        summary: a.summary || fb.summary || a.content_en || "",
        image: mediaUrl(a.uploadfiles, fb.image || "/img/default-image.jpg"),
        cta: a.cta_label || `Explore ${name}`,
      };
    })
    .sort((x, y) => (x.order ?? 1e9) - (y.order ?? 1e9) || (x.id ?? 0) - (y.id ?? 0))
    .map(({ order, ...rest }) => rest);

  const projects = projectRows.slice(0, PROJECT_LIMIT).map((row, i) => {
    const a = attrs(row);
    return {
      id: row.id ?? null,
      name: a.name || "",
      description: a.description || "",
      image: mediaUrl(a.uploadfiles, FALLBACK_PROJECT_IMAGES[i % FALLBACK_PROJECT_IMAGES.length]),
      clientLogo: mediaUrl(a.client_logo, null),
    };
  });

  const partners = clientRows
    .map((row) => {
      const a = attrs(row);
      return { name: a.name_en || "", logo: mediaUrl(a.uploadfiles, null) };
    })
    .filter((p) => p.logo);

  return { props: { services, projects, partners } };
}

export default function Home({ services = [], projects = [], partners = [] }) {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />

      <main>
        <HomeHero />

        {/* Services + Projects (4:3452) share the dot-grid background */}
        <section
          className="relative overflow-hidden bg-white"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(195,199,209,0.7) 1.75px, transparent 1.76px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "calc(50% - 720px + 1.75px) 1.75px",
          }}
        >
          {/* Dot fade (4:4715) — white at the top, fading out */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[903px] bg-[linear-gradient(180deg,#fff_-3.085%,rgba(255,255,255,0)_18.277%,rgba(255,255,255,0)_100%)]" />
          {/* Bottom fade into the ISAP section (4:5990) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[546px] bg-[linear-gradient(180deg,rgba(255,255,255,0)_84.795%,rgba(255,255,255,0.85)_100%)]" />

          <div className="relative">
            <HomeServices services={services} partners={partners} />
            <HomeProjects projects={projects} />
          </div>
        </section>

        <HomeIsap />
        <HomeContactCta />
      </main>

      <Footer />
    </div>
  );
}
