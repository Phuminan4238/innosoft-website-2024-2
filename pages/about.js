import NavBar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import VisionSection from "@/components/about/VisionSection";
import MissionSection from "@/components/about/MissionSection";
import { fetchStrapi, mediaUrl, attrs } from "@/lib/strapi";

/** Pick the N-th image of a Strapi v4 multi-media field (or null). */
function nthMedia(media, n) {
  const list = media?.data;
  if (Array.isArray(list)) return list[n] ? mediaUrl({ data: list[n] }) : null;
  return n === 0 ? mediaUrl(media) : null;
}

export async function getServerSideProps() {
  const json = await fetchStrapi("abouts?populate=uploadfiles&populate=mission", { data: [] });
  const entries = Array.isArray(json?.data) ? json.data.map(attrs) : [];
  const byTopic = (t) => entries.find((e) => String(e.topic || "").toLowerCase() === t) || {};

  const vision = byTopic("vision");
  const mission = byTopic("mission");

  const missionItems = (Array.isArray(mission.mission) ? mission.mission : [])
    .map((m) => String(m?.paragraph || m?.header || "").trim())
    .filter(Boolean);

  return {
    props: {
      visionStatement: vision.content_en ? String(vision.content_en) : null,
      missionItems,
      missionPhoto: nthMedia(mission.uploadfiles, 0),
      missionRoundPhoto: nthMedia(mission.uploadfiles, 1),
    },
  };
}

export default function AboutPage({ visionStatement, missionItems, missionPhoto, missionRoundPhoto }) {
  return (
    <>
      <NavBar />
      <main>
        <VisionSection statement={visionStatement} />
        <MissionSection items={missionItems} photo={missionPhoto} roundPhoto={missionRoundPhoto} />
      </main>
      <Footer />
    </>
  );
}
