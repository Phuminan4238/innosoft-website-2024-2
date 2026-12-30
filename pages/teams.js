import NavBar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/common/PageHeader";
import TeamGrid from "@/components/teams/TeamGrid";
import AlumniSection from "@/components/teams/AlumniSection";
import { fetchStrapi } from "@/lib/strapi";
import { normalizeMember } from "@/components/teams/members";

/** Teams page (Figma 4:9044) + member popup (19:4642). */
export default function Teams({ members, alumni, interns, peopleCount }) {
  return (
    <div className="bg-white">
      <NavBar />
      <main>
        <PageHeader
          title="Our Teams"
          subtitle="รู้จักทีมเบื้องหลังการสร้างสรรค์เทคโนโลยีและนวัตกรรมของ INNOSOFT"
        />
        <TeamGrid members={members} />
        <AlumniSection alumni={alumni} interns={interns} peopleCount={peopleCount} />
      </main>
      <Footer />
    </div>
  );
}

export async function getServerSideProps() {
  const res = await fetchStrapi(
    "teams?populate=uploadfiles&pagination[pageSize]=200&sort=order:asc",
    { data: [] }
  );
  const all = (Array.isArray(res?.data) ? res.data : []).map(normalizeMember);
  const byCategory = (c) => all.filter((m) => m.category === c);

  return {
    props: {
      // Grid: staff first, then partners (each already sorted by `order`).
      members: [...byCategory("staff"), ...byCategory("partner")],
      alumni: byCategory("alumni"),
      interns: byCategory("intern"),
      peopleCount: all.length,
    },
  };
}
