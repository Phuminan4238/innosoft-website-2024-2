import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import PartnerLogos from "./PartnerLogos";

/** Figma copy + photos used when Strapi has no data / no summary for a category. */
export const FALLBACK_SERVICES = {
  rcloud: {
    name: "rCloud",
    summary: "บริการทรัพยากรประมวลผลประสิทธิภาพสูง สำหรับงานวิจัยและงานที่ต้องใช้พลังประมวลผลสูง",
    image: "/img/home/service-rcloud.jpg",
  },
  design: {
    name: "Design",
    summary: "ออกแบบประสบการณ์และส่วนติดต่อผู้ใช้ เพื่อให้ผลิตภัณฑ์ใช้งานง่ายและตอบโจทย์ความต้องการ",
    image: "/img/home/service-design.jpg",
  },
  development: {
    name: "Development",
    summary: "พัฒนาเว็บไซต์และซอฟต์แวร์ที่ตอบโจทย์การใช้งาน พร้อมรองรับความต้องการและการเติบโตในอนาคต",
    image: "/img/home/service-development.jpg",
  },
  training: {
    name: "Training",
    summary: "ถ่ายทอดความรู้และทักษะด้านเทคโนโลยี ผ่านการอบรมและการลงมือปฏิบัติจริง เพื่อให้สามารถนำไปประยุกต์ใช้ได้",
    image: "/img/home/service-training.jpg",
  },
};

export const toAnchor = (text = "") =>
  String(text).trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

/** Service card (Figma component "Service card", instances 4:4757 / 4:4758 / 4:4759 / 4:4766). */
function ServiceCard({ name, summary, image, cta, href, offset }) {
  return (
    <Link
      href={href}
      data-card
      className={`group relative flex h-[360px] w-[85vw] max-w-[570px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[24px] p-6 transition-transform duration-300 hover:-translate-y-2 md:h-[425px] md:w-[570px] md:p-8 ${
        offset ? "md:mt-10" : ""
      }`}
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-0 size-full rounded-[24px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(17,17,17,0.02) 0%, rgba(17,17,17,0.16) 32%, rgba(17,17,17,0.61) 64%, rgba(17,17,17,0.91) 100%)",
        }}
      />
      <div className="relative flex w-full max-w-[516px] flex-col gap-4 pr-14 text-white">
        {/* Accent line (hover state) */}
        <span className="block h-[3px] w-10 rounded-[2px] bg-primary-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="flex flex-col gap-1">
          <h3 className="text-h3 font-bold">{name}</h3>
          <p className="line-clamp-3 text-body font-medium">{summary}</p>
        </div>
        <span className="text-body font-medium">{cta}</span>
      </div>
      {/* Arrow button (hover state) */}
      <span className="absolute bottom-6 right-6 flex size-12 items-center justify-center rounded-full bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:bottom-[18px] md:right-[30px]">
        <img src="/img/home/icon-arrow-dark.svg" alt="" width={24} height={24} className="size-6" />
      </span>
    </Link>
  );
}

function ArrowButton({ dir, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "left" ? "Previous services" : "Next services"}
      className="flex size-12 items-center justify-center rounded-full bg-secondary-700 transition-colors hover:bg-primary-500 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-secondary-700"
    >
      <img src={`/img/home/icon-angle-${dir}.svg`} alt="" width={24} height={24} className="size-6" />
    </button>
  );
}

/** Figma: Our Services (art) (4:3453) — partner logos, heading with prev/next, service-card carousel. */
export default function HomeServices({ services = [], partners = [] }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges, services.length]);

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const list = services.length
    ? services
    : Object.entries(FALLBACK_SERVICES).map(([key, s]) => ({ ...s, category: key }));

  return (
    <div className="relative">
      {/* "Services" outlined watermark (4:4716) */}
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none absolute left-1/2 top-[120px] hidden -translate-x-[340px] select-none whitespace-nowrap text-[220px] font-bold leading-normal opacity-40 md:block"
      >
        Services
      </p>

      <div className="relative mx-auto max-w-[1440px] px-4 pt-16 md:px-page lg:px-[100px]">
        <PartnerLogos partners={partners} />

        {/* Heading (4:4749) */}
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-[758px] flex-col gap-1 text-neutral-1000">
            <h2 className="text-h3 font-bold">Our Services</h2>
            <p className="text-[18px] leading-6">
              เราพร้อมสนับสนุนทุกความต้องการของคุณ ด้วยบริการ เทคโนโลยี และความเชี่ยวชาญจากทีมงานของเรา
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ArrowButton dir="left" onClick={() => scroll(-1)} disabled={edges.start} />
            <ArrowButton dir="right" onClick={() => scroll(1)} disabled={edges.end} />
          </div>
        </div>
      </div>

      {/* Expertise categories carousel (4:4756) — bleeds off the right edge like the design */}
      <div className="relative mx-auto max-w-[1440px]">
        <div
          ref={trackRef}
          onScroll={updateEdges}
          className="no-scrollbar flex snap-x snap-mandatory items-start gap-6 overflow-x-auto scroll-pl-4 px-4 pb-12 pt-10 md:scroll-pl-page md:px-page md:pb-16 md:pt-[58px] lg:scroll-pl-[108px] lg:pl-[108px] lg:pr-[100px]"
        >
          {list.map((s, i) => (
            <ServiceCard
              key={s.id ?? s.category ?? i}
              name={s.name}
              summary={s.summary}
              image={s.image}
              cta={s.cta || `Explore ${s.name}`}
              href={`/service#${toAnchor(s.category || s.name)}`}
              offset={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
