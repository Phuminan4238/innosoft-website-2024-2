import Btn from "@/components/common/Btn";

/**
 * "Alumni + ISAP" section (Figma 4:9132).
 *  - Left: sticky copy (4:9195) with the alumni stat.
 *  - Right: three photo columns (4:9207) that drift in opposite directions
 *    (CSS marquee; columns 1 & 3 up, column 2 down; paused for reduced motion).
 *  - Bottom: ISAP alumni strip (4:9255) with up to 8 interns.
 */

// Tile heights per column, straight from the Figma columns (4:9208 / 4:9221 / 4:9237).
const COLUMN_HEIGHTS = [
  [300, 220, 360, 260],
  [240, 380, 200, 320, 260],
  [340, 210, 300, 240, 360],
];
// Empty-tile fills used by the Figma placeholders (neutral-100, primary-50, primary-100).
const PLACEHOLDER_BG = ["bg-[#F5F5F5]", "bg-primary-50", "bg-primary-100"];
const DIRECTIONS = ["up", "down", "up"];
// Negative delays stagger the columns like the Figma offsets (top -40 / -330 / -120).

function NameTag({ label, className = "" }) {
  return (
    <span className={`inline-flex max-w-[calc(100%-14px)] items-center justify-center rounded-full bg-secondary-100 px-3 pb-0.5 pt-1 ${className}`}>
      <span className="truncate text-label font-medium text-neutral-1000">{label}</span>
    </span>
  );
}

function AlumniTile({ person, height, tilt, placeholderBg }) {
  const label = person
    ? [person.name, person.position].filter(Boolean).join(" · ")
    : "ชื่อ สกุล · ที่ทำงาน";
  return (
    <div className="shrink-0 py-[3px]" style={{ height: height + 6 }}>
      <div
        className={`relative w-full overflow-hidden rounded-[24px] border-[5px] border-white ${person?.photo ? "bg-[#F5F5F5]" : placeholderBg}`}
        style={{ height, transform: `rotate(${tilt}deg)` }}
      >
        {person?.photo && (
          <img src={person.photo} alt={person.name} loading="lazy" className="absolute inset-0 size-full object-cover" />
        )}
        <NameTag label={label} className="absolute bottom-2.5 left-[7px]" />
      </div>
    </div>
  );
}

/** Split alumni round-robin into 3 columns, repeating to keep each column full. */
function buildColumns(alumni) {
  return COLUMN_HEIGHTS.map((heights, col) => {
    const minTiles = heights.length;
    let items;
    if (alumni.length === 0) {
      items = heights.map(() => null);
    } else {
      const own = alumni.filter((_, i) => i % 3 === col);
      const pool = own.length ? own : alumni;
      const count = Math.max(minTiles, pool.length);
      items = Array.from({ length: count }, (_, i) => pool[i % pool.length]);
    }
    return items.map((person, i) => ({
      person,
      height: heights[i % heights.length],
      tilt: (i + col) % 2 === 0 ? 1.6 : -1.6,
      placeholderBg: PLACEHOLDER_BG[(i + col) % PLACEHOLDER_BG.length],
    }));
  });
}

function PhotoColumns({ alumni }) {
  const columns = buildColumns(alumni);
  return (
    <div className="relative h-[560px] overflow-hidden rounded-[32px] lg:h-[880px]">
      <div className="flex h-full gap-6 sm:gap-[14px]">
        {columns.map((tiles, col) => (
          <div
            key={col}
            className={`min-w-0 flex-1 ${col === 2 ? "hidden sm:block" : ""}`}
          >
            {/* Track holds the tiles twice; translating by -50% loops seamlessly. */}
            <div className={`teams-marquee teams-marquee-${DIRECTIONS[col]} flex flex-col`} style={{ animationDuration: `${44 + col * 8}s`, animationDelay: `-${[3, 14, 7][col]}s` }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex flex-col gap-6 pb-6" aria-hidden={copy === 1 ? "true" : undefined}>
                  {tiles.map((t, i) => (
                    <AlumniTile key={i} {...t} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-white to-white/0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[90px] bg-gradient-to-b from-white/0 to-white" />
      <style>{`
        .teams-marquee { animation-timing-function: linear; animation-iteration-count: infinite; will-change: transform; }
        .teams-marquee-up { animation-name: teams-marquee-up; }
        .teams-marquee-down { animation-name: teams-marquee-down; }
        .teams-marquee:hover { animation-play-state: paused; }
        @keyframes teams-marquee-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes teams-marquee-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) {
          .teams-marquee { animation: none; }
          .teams-marquee-down { transform: translateY(-25%); }
        }
      `}</style>
    </div>
  );
}

function IsapStrip({ interns }) {
  const tiles = interns.length ? interns.slice(0, 8) : Array.from({ length: 8 }, () => null);
  return (
    <div className="relative overflow-hidden rounded-[40px] border-[1.5px] border-primary-100 bg-white/[0.32] p-6 shadow-[0px_10px_30px_-5px_#593b2914] md:p-8">
      <div className="relative flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-h5 font-bold text-secondary-900">
            น้องๆ ที่เคยร่วมโครงการ <span className="text-primary-500">ISAP</span>
          </h3>
          <Btn href="/isap" variant="dark" size="none" arrow className="px-5 py-3 text-[18px] font-medium leading-6">
            ดูโครงการ ISAP
          </Btn>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-8">
          {tiles.map((p, i) => (
            <div
              key={p?.id ?? i}
              className="relative flex h-[150px] flex-col items-start justify-end overflow-hidden rounded-[24px] border-[3px] border-white bg-[#F5F5F5] p-2.5"
            >
              {p?.photo && <img src={p.photo} alt={p.name} loading="lazy" className="absolute inset-0 size-full object-cover" />}
              <NameTag label={p?.name || "ชื่อ สกุล"} className="relative" />
            </div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_2px_3px_0px_#ffffffd9]" />
    </div>
  );
}

export default function AlumniSection({ alumni = [], interns = [], peopleCount = 0 }) {
  const stat = alumni.length ? `${alumni.length}+` : peopleCount ? `${peopleCount}+` : "XX+";
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Decorative layers (positions from the 1440 frame) */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]" aria-hidden="true">
        <img src="/img/teams/section-glow.svg" alt="" className="absolute left-[440px] top-[-9px] h-[969px] w-[1220px] max-w-none" />
        <img src="/img/teams/isap-glow.svg" alt="" className="absolute left-[-360px] top-[836px] hidden h-[700px] w-[940px] max-w-none lg:block" />
        <img src="/img/deco/dot-grid.svg" alt="" className="absolute left-[520px] top-9 hidden h-[58px] w-[130px] lg:block" />
        <img src="/img/teams/doodles.svg" alt="" className="absolute left-0 top-0 hidden h-[1416px] w-[1440px] max-w-none lg:block" />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-16 px-4 pb-16 pt-16 md:px-page lg:pb-[95px] lg:pt-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <div className="flex flex-col items-start gap-7 lg:sticky lg:top-28 lg:w-[486px] lg:shrink-0">
            <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-primary-200 bg-primary-50 px-4 py-2">
              <img src="/img/teams/alumni-dot.svg" alt="" width={8} height={8} className="size-2" />
              <span className="text-body font-medium text-primary-500">ALUMNI</span>
            </span>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="text-h3 font-bold text-secondary-900 md:text-h2">
                  ครั้งหนึ่งที่ <span className="text-primary-500">Innosoft</span>
                </h2>
                <p className="text-h6 font-semibold text-secondary-900">
                  ทุกคนที่เคยร่วมเดินทางกับเรา ล้วนเป็นส่วนหนึ่งของเรื่องราวและการเติบโตของ Innosoft
                </p>
              </div>
              <p className="text-body text-secondary-600">
                แม้วันนี้จะอยู่บนเส้นทางที่แตกต่างกัน แต่ช่วงเวลาที่เราได้สร้างสรรค์สิ่งต่าง ๆ ร่วมกันยังคงเป็นส่วนหนึ่งของเราเสมอ
              </p>
            </div>
            <div className="flex items-center gap-4 whitespace-nowrap rounded-[28px] border border-primary-300 bg-primary-50 px-7 py-3">
              <span className="text-[48px] font-bold leading-[52px] text-primary-500">{stat}</span>
              <span className="text-body text-secondary-600">คนที่เคยร่วมงานกับเรา</span>
            </div>
          </div>

          <div className="min-w-0 flex-1 lg:ml-10">
            <PhotoColumns alumni={alumni} />
          </div>
        </div>

        <IsapStrip interns={interns} />
      </div>
    </section>
  );
}
