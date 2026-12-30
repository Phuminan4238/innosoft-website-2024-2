import NavBar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceRow from "@/components/services/ServiceRow";
import IdeaCta from "@/components/services/IdeaCta";
import { DEFAULT_SERVICES, SERVICE_FALLBACKS } from "@/components/services/serviceData";
import { fetchStrapi, mediaUrl, attrs } from "@/lib/strapi";

const slug = (s) =>
  String(s || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

export async function getServerSideProps() {
  // `order` and `contact` only exist after the backend-redesign deploy; until then
  // production rejects the query (400), so retry with the legacy populate.
  let json = await fetchStrapi("services?populate=uploadfiles&populate=contact&sort=order:asc", null);
  if (!Array.isArray(json?.data)) json = await fetchStrapi("services?populate=uploadfiles", { data: [] });

  const entries = (Array.isArray(json?.data) ? json.data : [])
    .map((e) => ({ id: e?.id ?? 0, a: attrs(e) }))
    .sort((x, y) => (x.a.order ?? 1e9) - (y.a.order ?? 1e9) || x.id - y.id);

  const seen = new Set();
  const services = entries.map(({ id, a }, i) => {
    const category = a.category || a.topic || "";
    const fb = SERVICE_FALLBACKS[String(category).toLowerCase()] || {};
    let anchor = slug(category) || `service-${id || i}`;
    if (seen.has(anchor)) anchor = `${anchor}-${id || i}`;
    seen.add(anchor);
    return {
      id: anchor,
      topic: a.topic || fb.topic || category || "Service",
      category: category || null,
      headline: a.headline || fb.headline || null,
      content: a.content_en || fb.content || null,
      image: mediaUrl(a.uploadfiles, fb.image || "/img/default-image.jpg"),
      ctaLabel: a.cta_label || fb.ctaLabel || "ติดต่อเรา",
      contact: a.contact && typeof a.contact === "object" ? a.contact : null,
    };
  });

  return { props: { services: services.length ? services : DEFAULT_SERVICES } };
}

export default function ServicePage({ services = DEFAULT_SERVICES }) {
  return (
    <>
      <NavBar />
      <main>
        {services.map((s, i) => (
          <ServiceRow key={s.id} service={s} imageLeft={i % 2 === 1} first={i === 0} />
        ))}
        <IdeaCta />
      </main>
      <Footer />
    </>
  );
}
