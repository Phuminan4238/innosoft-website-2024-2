import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Btn from "@/components/common/Btn";

/** Figma placeholder cards (4:5998 / 4:6000 / 4:6001) used when Strapi returns nothing. */
export const FALLBACK_PROJECTS = [
  {
    id: null,
    name: "Asia Pacific Symposium on Safety (APSS 2023)",
    description:
      'ภาควิชาวิศวกรรมเคมี ได้จัดงานประชุมวิชาการ "Asia Pacific Symposium on Safety " จึงได้จัดทำเว็บไซต์สำหรับการ ส่งบทคัดย่อ/บทความ กำหนดผู้รีวิว และอัพเดตสถานะ',
    image: "/img/home/project-1.jpg",
  },
  {
    id: null,
    name: "Asia Pacific Symposium on Safety (APSS 2023)",
    description:
      'ภาควิชาวิศวกรรมเคมี ได้จัดงานประชุมวิชาการ "Asia Pacific Symposium on Safety " จึงได้จัดทำเว็บไซต์สำหรับการ ส่งบทคัดย่อ/บทความ กำหนดผู้รีวิว และอัพเดตสถานะ',
    image: "/img/home/project-apss.jpg",
  },
  {
    id: null,
    name: "KMUTT Journal Website",
    description: "สำนักงานวิจัย นวัตกรรมและพันธมิตร (สวนพ.)",
    image: "/img/home/project-3.jpg",
  },
];
export const FALLBACK_PROJECT_IMAGES = FALLBACK_PROJECTS.map((p) => p.image);
export const FALLBACK_CLIENT_LOGO = "/img/home/project-client-kmutt.svg";

/** Project card (Figma component "Project card": 450px text column + 410x308 image). */
function ProjectCard({ project, active, onActivate }) {
  const href = project.id != null ? `/project/${project.id}` : "/project";
  return (
    <Link
      href={href}
      data-card
      onClick={(e) => {
        // Clicking a side card brings it to the centre first (slider behaviour).
        if (!active) {
          e.preventDefault();
          onActivate();
        }
      }}
      className={`group flex w-[85vw] max-w-[884px] shrink-0 snap-center flex-col-reverse gap-6 transition-[transform,opacity] duration-500 md:w-[884px] md:flex-row md:items-center ${
        active ? "rotate-0 opacity-100" : "opacity-60 md:rotate-[1.2deg] md:opacity-100"
      }`}
    >
      <div className="flex w-full flex-col justify-center gap-4 md:h-[220px] md:w-[450px] md:shrink-0">
        <div className="flex flex-col gap-2">
          <img
            src={project.clientLogo || FALLBACK_CLIENT_LOGO}
            alt=""
            className="h-7 w-auto max-w-[96px] self-start object-contain"
          />
          <h3 className="line-clamp-2 text-h5 font-bold text-[#1f1f1f] transition-colors group-hover:text-primary-500">
            {project.name}
          </h3>
          <p className="line-clamp-3 text-body text-neutral-600">{project.description}</p>
        </div>
        <span className="inline-flex items-center gap-2 text-body font-medium text-neutral-1000 transition-colors group-hover:text-primary-500">
          View project
        </span>
      </div>
      <div className="relative aspect-[410/308] w-full overflow-hidden rounded-[20px] md:h-[308px] md:w-[410px] md:shrink-0">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </Link>
  );
}

/** Figma: Our Projects (art) (4:4773) — heading + centred project slider with edge fades. */
export default function HomeProjects({ projects = [] }) {
  const list = projects.length ? projects : FALLBACK_PROJECTS;
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const cards = () => Array.from(trackRef.current?.querySelectorAll("[data-card]") || []);

  const scrollToIndex = useCallback((i, behavior = "smooth") => {
    const el = trackRef.current;
    const card = el?.querySelectorAll("[data-card]")[i];
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior });
  }, []);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards().forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  };

  // Design starts with the second card centred (neighbours peeking on both sides).
  useEffect(() => {
    const start = list.length > 2 ? 1 : 0;
    scrollToIndex(start, "auto");
    setActive(start);
  }, [list.length, scrollToIndex]);

  return (
    <div className="relative">
      {/* "Projects" outlined watermark (4:5991) */}
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none absolute left-1/2 top-[-30px] hidden translate-x-[-80px] select-none whitespace-nowrap text-[220px] font-bold leading-normal opacity-40 md:block"
      >
        Projects
      </p>

      {/* Heading (4:5992) */}
      <div className="relative mx-auto max-w-[1440px] px-4 pt-16 md:px-page lg:px-[100px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1 text-neutral-1000">
            <h2 className="text-h3 font-bold">Our Projects</h2>
            <p className="text-[18px] leading-6">พาไปดูผลงานที่เราสร้าง และเรื่องราวของปัญหาที่เราเข้าไปช่วยแก้ไข</p>
          </div>
          <Btn
            href="/project"
            variant="dark"
            size="none"
            className="self-start px-[15px] py-[5px] text-body font-semibold md:self-auto"
            style={{ gap: 15 }}
          >
            View all projects
            <img src="/img/home/icon-arrow-small-right.svg" alt="" width={16} height={16} className="size-4" />
          </Btn>
        </div>
      </div>

      {/* Project slider (4:5997) */}
      <div className="relative mx-auto max-w-[1440px]">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory items-center gap-6 overflow-x-auto px-[7.5vw] py-10 md:gap-[72px] md:px-[calc(50%-442px)] md:py-[74px]"
        >
          {list.map((p, i) => (
            <ProjectCard key={p.id ?? i} project={p} active={i === active} onActivate={() => scrollToIndex(i)} />
          ))}
        </div>
        {/* Edge fades (4:5999 / 4:6002) */}
        <div
          className="pointer-events-none absolute left-0 top-0 hidden h-full w-[270px] md:block"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #fff 0%, rgba(255,255,255,0.85) 35%, rgba(255,255,255,0.35) 70%, rgba(255,255,255,0) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[270px] md:block"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 30%, rgba(255,255,255,0.85) 65%, #fff 100%)",
          }}
        />
      </div>
    </div>
  );
}
