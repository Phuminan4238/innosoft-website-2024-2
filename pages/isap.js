import { useCallback } from "react";
import NavBar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useContactModal } from "@/components/common/ContactModal";
import { fetchStrapi } from "@/lib/strapi";
import IsapHero from "@/components/isap/IsapHero";
import IsapAbout from "@/components/isap/IsapAbout";
import IsapRoles from "@/components/isap/IsapRoles";
import IsapAlumni from "@/components/isap/IsapAlumni";
import IsapFaq from "@/components/isap/IsapFaq";
import IsapCta from "@/components/isap/IsapCta";
import {
  DETAILS_ANCHOR,
  normalizeAlumniProjects,
  normalizeFaqs,
  normalizeIsap,
  normalizeRoles,
  normalizeStories,
} from "@/components/isap/data";

/**
 * ISAP — Innosoft Student Associate Program (Figma 4:6313; closed hero 4:8940).
 * Preview the closed-recruitment hero with `/isap?closed=1`.
 */
export async function getServerSideProps({ query }) {
  const [isapJson, rolesJson, faqJson, storiesJson, projectsJson] = await Promise.all([
    fetchStrapi("isap?populate=*", { data: null }),
    fetchStrapi("isap-positions?sort=order:asc", { data: [] }),
    fetchStrapi("faqs?filters[page][$eq]=isap&sort=order:asc", { data: [] }),
    fetchStrapi("testimonials?populate=photo&sort=order:asc", { data: [] }),
    fetchStrapi("projects?filters[isap_showcase][$eq]=true&populate=uploadfiles&sort=publishedAt:desc", { data: [] }),
  ]);

  const isap = normalizeIsap(isapJson);
  const previewClosed = query?.closed === "1" || query?.closed === "true";

  return {
    props: {
      isap: { ...isap, isOpen: previewClosed ? false : isap.isOpen },
      roles: normalizeRoles(rolesJson),
      faqs: normalizeFaqs(faqJson),
      stories: normalizeStories(storiesJson),
      projects: normalizeAlumniProjects(projectsJson),
    },
  };
}

export default function IsapPage({ isap, roles, faqs, stories, projects }) {
  const { openContact } = useContactModal();

  const contact = useCallback(() => openContact("isap", isap.contact), [openContact, isap.contact]);

  // Apply → Strapi apply_url while recruitment is open; otherwise (or with no URL) → ISAP contact modal.
  const apply = useCallback(() => {
    if (isap.isOpen && isap.applyUrl) {
      window.open(isap.applyUrl, "_blank", "noopener,noreferrer");
    } else {
      contact();
    }
  }, [isap.isOpen, isap.applyUrl, contact]);

  const scrollToDetails = useCallback(() => {
    document.getElementById(DETAILS_ANCHOR)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      <NavBar />
      <main>
        <IsapHero
          isOpen={isap.isOpen}
          facts={isap.facts}
          closedTitle={isap.closedTitle}
          closedSubtitle={isap.closedSubtitle}
          heroImage={isap.heroImage}
          onApply={apply}
          onDetails={scrollToDetails}
        />
        <IsapAbout id={DETAILS_ANCHOR} whatYouDo={isap.whatYouDo} requirements={isap.requirements} />
        <IsapRoles roles={roles} onApply={apply} />
        <IsapAlumni projects={projects} stories={stories} />
        <IsapFaq faqs={faqs} />
        <IsapCta subheading={isap.ctaSubheading} onApply={apply} onContact={contact} />
      </main>
      <Footer />
    </>
  );
}
