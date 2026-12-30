import { useEffect, useMemo, useRef, useState } from "react";
import NavBar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/common/PageHeader";
import Pagination from "@/components/common/Pagination";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilters from "@/components/projects/ProjectFilters";
import { FALLBACK_PROJECTS, PROJECTS_PER_PAGE, toCard } from "@/components/projects/projectData";
import { fetchStrapi } from "@/lib/strapi";

const BASE_QUERY = "sort=publishedAt:desc&pagination[pageSize]=200";

export async function getServerSideProps() {
  // `client_logo` is not deployed yet; if Strapi rejects the unknown populate key, retry without it.
  let res = await fetchStrapi(`projects?populate[0]=uploadfiles&populate[1]=client_logo&${BASE_QUERY}`, null);
  if (!res || !Array.isArray(res.data)) {
    res = await fetchStrapi(`projects?populate=uploadfiles&${BASE_QUERY}`, null);
  }
  const entries = Array.isArray(res?.data) ? res.data : [];
  const projects = entries.map(toCard).filter((p) => p.name);
  return { props: { projects: projects.length ? projects : FALLBACK_PROJECTS } };
}

export default function Projects({ projects }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const gridRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.name} ${p.description}`.toLowerCase().includes(q))
    );
  }, [projects, category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PROJECTS_PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PROJECTS_PER_PAGE, current * PROJECTS_PER_PAGE);

  // Reset to the first page whenever the filter or search changes.
  useEffect(() => {
    setPage(1);
  }, [category, query]);

  const changePage = (p) => {
    setPage(p);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-white">
      <NavBar />
      <main>
        <PageHeader
          title="Our Projects"
          subtitle="สำรวจผลงานจากหลากหลายมิติของเทคโนโลยี ตั้งแต่โครงสร้างพื้นฐานไปจนถึงซอฟต์แวร์"
        />

        <section className="relative">
          <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-8 md:px-page md:pt-16">
            <ProjectFilters category={category} onCategory={setCategory} query={query} onQuery={setQuery} />

            <div ref={gridRef} className="scroll-mt-24 pt-10 md:pt-[60px]">
              {visible.length ? (
                <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 md:gap-y-[60px] lg:grid-cols-3">
                  {visible.map((p, i) => (
                    <ProjectCard key={p.id ?? `fallback-${i}`} {...p} />
                  ))}
                </div>
              ) : (
                <p className="py-20 text-center text-body text-secondary-600">ไม่พบโปรเจกต์ที่ตรงกับการค้นหา</p>
              )}
            </div>

            <Pagination page={current} totalPages={totalPages} onChange={changePage} className="mt-10" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
