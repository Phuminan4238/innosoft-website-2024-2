import NavBar from "@/components/layout/Navbar";
import Seo from "@/components/common/Seo";
import Footer from "@/components/layout/Footer";
import ProjectPublicView from "@/components/projects/ProjectPublicView";
import { FALLBACK_COVER } from "@/components/projects/projectData";
import { attrs, fetchStrapi, mediaUrl } from "@/lib/strapi";

export async function getServerSideProps({ params }) {
  const id = String(params?.id || "");
  if (!/^\d+$/.test(id)) return { notFound: true };

  // Internal project fields are private in Strapi. ProjectInternalView must stay unrouted until there is a login.
  const res = await fetchStrapi(`projects/${id}?populate=uploadfiles`, null);
  if (!res?.data) return { notFound: true };

  const a = attrs(res.data);
  const project = {
    id: res.data.id ?? Number(id),
    name: a.name || "",
    description: a.description || "",
    content: a.content || "",
    cover: mediaUrl(a.uploadfiles, FALLBACK_COVER),
  };

  return { props: { project } };
}

export default function ProjectDetail({ project }) {
  return (
    <div className="bg-white">
      <Seo
        title={project.name}
        description={project.description}
        image={project.cover?.startsWith("http") ? project.cover : undefined}
        path={`/project/${project.id}`}
      />
      <NavBar />
      <main><ProjectPublicView {...project} /></main>
      <Footer />
    </div>
  );
}
