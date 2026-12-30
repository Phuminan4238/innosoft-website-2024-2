import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DOT_FADE_STYLE, DOT_GRID_STYLE } from "@/components/isap/IsapRoles";

/**
 * S6 · ผลงานรุ่นพี่ ISAP (Figma 4:6971): "Projects block" (4:8864) with 3 "Alumni project card"s
 * and the "Stories carousel" (4:8876) with working prev/next + dots.
 */

const D = "/img/isap";
const PLACEHOLDER_BG = "linear-gradient(149.04deg, #F4F5F7 0%, #FEE4D2 71.429%)";

function AlumniProjectCard({ project }) {
  const body = (
    <>
      <div className="relative h-[240px] w-full shrink-0 overflow-hidden" style={{ backgroundImage: PLACEHOLDER_BG }}>
        {project.image && (
          <img
            src={project.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        {project.tag && (
          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1">
            <img src={`${D}/tag-dot.svg`} alt="" width="6" height="6" className="size-[6px]" />
            <span className="text-label font-medium text-primary-500">{project.tag}</span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-[6px] p-6">
        <h3 className="text-h6 font-bold text-neutral-1000">{project.title}</h3>
        {project.meta && <p className="text-body-sm text-[#6B7080]">{project.meta}</p>}
        <span className="mt-auto flex items-center gap-1 pt-[10px]">
          <span className="text-label font-medium text-secondary-800 group-hover:text-primary-500">ดูผลงาน</span>
          <img src={`${D}/arrow-small-right-dark.svg`} alt="" width="24" height="24" className="size-6" />
        </span>
      </div>
    </>
  );
  const cls =
    "group flex h-full flex-col overflow-hidden rounded-[24px] border-[1.5px] border-secondary-100 bg-white shadow-[0px_0px_10px_1px_rgba(17,17,17,0.05)]";
  return (
    <Link href={project.id != null ? `/project/${project.id}` : "/project"} className={cls}>
      {body}
    </Link>
  );
}

function StoryCard({ story, active }) {
  return (
    <article
      className={`relative flex h-full min-h-[360px] flex-col gap-4 overflow-hidden rounded-[28px] px-8 py-9 shadow-[0px_0px_10px_1px_rgba(17,17,17,0.05)] transition-colors duration-300 md:min-h-[400px] md:px-[52px] md:py-11 ${
        active ? "bg-secondary-800" : "border-[1.5px] border-secondary-100 bg-white"
      }`}
    >
      {active && (
        <div aria-hidden="true" className="pointer-events-none absolute left-[400px] top-[290px] size-[260px]">
          <div className="absolute inset-[-34.62%]">
            <img src={`${D}/story-glow.svg`} alt="" className="block size-full max-w-none" />
          </div>
        </div>
      )}
      <p aria-hidden="true" className="relative text-h1 font-bold text-primary-500">
        “
      </p>
      <blockquote className={`relative text-h6 font-semibold ${active ? "text-white" : "text-neutral-1000"}`}>
        {story.quote}
      </blockquote>
      <div className="flex-1" />
      <div className={`relative h-px w-full ${active ? "bg-white" : "bg-secondary-200"}`} />
      <div className="relative flex items-center gap-4">
        <img
          src={story.photo || `${D}/avatar-placeholder.svg`}
          alt=""
          width="70"
          height="70"
          className="size-[70px] shrink-0 rounded-full object-cover"
        />
        <div className={`flex min-w-0 flex-col gap-[2px] ${active ? "text-white" : ""}`}>
          <p className={`text-body font-medium ${active ? "" : "text-neutral-1000"}`}>{story.name}</p>
          {story.role && <p className={`text-body-sm ${active ? "" : "text-[#6B7080]"}`}>{story.role}</p>}
        </div>
      </div>
    </article>
  );
}

function StoriesCarousel({ stories }) {
  const [index, setIndex] = useState(0);
  const stripRef = useRef(null);
  const cardRefs = useRef([]);
  const last = stories.length - 1;

  const goTo = useCallback(
    (i) => {
      const next = Math.max(0, Math.min(last, i));
      setIndex(next);
      const strip = stripRef.current;
      const card = cardRefs.current[next];
      if (strip && card) strip.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    },
    [last]
  );

  // Keep the active dot in sync when the user swipes the strip.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return undefined;
    let t;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const x = strip.scrollLeft;
        let best = 0;
        let bestDist = Infinity;
        cardRefs.current.forEach((c, i) => {
          const d = c ? Math.abs(c.offsetLeft - x) : Infinity;
          if (d < bestDist) {
            best = i;
            bestDist = d;
          }
        });
        setIndex(best);
      }, 80);
    };
    strip.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      strip.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-[28px] font-bold leading-[42px] text-neutral-1000 md:text-h3">เรื่องเล่าจากคนที่เคยผ่านโครงการ</h2>
      <div className="relative -mr-4 md:-mr-page">
        <div
          ref={stripRef}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-6 overflow-x-auto py-6"
          aria-roledescription="carousel"
        >
          {stories.map((s, i) => (
            <div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="w-[85%] max-w-[560px] shrink-0 snap-start md:w-[560px]"
            >
              <StoryCard story={s} active={i === index} />
            </div>
          ))}
          <div aria-hidden="true" className="w-[15%] shrink-0 md:w-[calc(100%-584px)]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[80px] md:w-[382px]"
          style={{ backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 31.25%, #FFFFFF 100%)" }}
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {stories.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`เรื่องเล่าที่ ${i + 1}`}
              aria-current={i === index}
              className={`h-[10px] rounded-full transition-all ${i === index ? "w-7 bg-primary-500" : "w-[10px] bg-secondary-200 hover:bg-secondary-300"}`}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="ก่อนหน้า"
            className="flex items-center justify-center rounded-full border-[1.5px] border-secondary-200 bg-white p-3 transition-opacity hover:border-secondary-300 disabled:cursor-default disabled:opacity-40"
          >
            <img src={`${D}/arrow-small-left-dark.svg`} alt="" width="24" height="24" className="size-6" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === last}
            aria-label="ถัดไป"
            className="flex items-center justify-center rounded-full bg-secondary-700 p-3 transition-opacity hover:bg-secondary-800 disabled:cursor-default disabled:opacity-40"
          >
            <img src={`${D}/arrow-small-right-white.svg`} alt="" width="24" height="24" className="size-6" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function IsapAlumni({ projects, stories }) {
  if (!projects.length && !stories.length) return null;
  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={DOT_GRID_STYLE} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={DOT_FADE_STYLE} />
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-20 px-4 py-16 md:px-page">
        {/* Projects block (4:8864) */}
        {projects.length > 0 && <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="text-[28px] font-bold leading-[42px] text-neutral-1000 md:text-h3">สิ่งที่รุ่นพี่สร้างไว้</h2>
              <p className="text-body text-neutral-600">ผลงานจริงจากโปรเจกต์ที่รุ่นพี่ ISAP ลงมือทำร่วมกับทีม Innosoft</p>
            </div>
            <Link href="/project" className="group flex shrink-0 items-center gap-[6px]">
              <span className="text-body font-medium text-secondary-800 group-hover:text-primary-500">ดูผลงานทั้งหมด</span>
              <img src={`${D}/arrow-small-right-dark.svg`} alt="" width="24" height="24" className="size-6" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 pb-6 pt-3 sm:grid-cols-2 lg:grid-cols-3 xl:max-w-[1248px]">
            {projects.map((p, i) => (
              <AlumniProjectCard key={p.id ?? i} project={p} />
            ))}
          </div>
        </div>}

        {stories.length > 0 && <StoriesCarousel stories={stories} />}
      </div>
    </section>
  );
}
