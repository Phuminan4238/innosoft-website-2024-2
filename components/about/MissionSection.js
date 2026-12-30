import SectionLabel from "./SectionLabel";

/** Figma copy for the 5 "Mission item" rows (19:4442 … 19:4468). */
export const MISSION_FALLBACK = [
  "พัฒนาและบริหารจัดการระบบซอฟต์แวร์ด้านการเรียนการสอน ด้านการบริหารจัดการ ภายในมหาวิทยาลัย ให้เป็นมาตรฐานเดียวกัน และสามารถใช้งานร่วมกันได้ระหว่างหน่วยงานต่างๆ",
  "ให้บริการพัฒนาระบบซอฟต์แวร์เชิงวิจัยด้านการประมวลผล\nประสิทธิภาพสูงสำหรับนักวิจัยในมหาวิทยาลัย",
  "ให้บริการเครื่องประมวลผลประสิทธิภาพสูงแก่นักวิจัยภายใน และภายนอกมหาวิทยาลัย",
  "ให้การสนับสนุนการขับเคลื่อนมหาวิทยาลัยด้วยข้อมูล\n(Data Driven University)",
  "พัฒนากำลังคนด้านเทคโนโลยีสารสนเทศ และนวัตกรรม",
];

export const MISSION_PHOTO = "/img/about/mission-photo.jpg";
// The Figma round photo already has its white ring baked into the PNG.
export const MISSION_PHOTO_ROUND = "/img/about/mission-photo-round.png";

// Arch: 195px top radii on a 390x540 box, 28px bottom radii — as percentages so it scales.
const ARCH_RADIUS = "50% 50% 7.18% 7.18% / 36.11% 36.11% 5.19% 5.19%";

/** Arched photo composition (Figma "Mission art" 4:6262, 560x680). */
function MissionArt({ photo, roundPhoto }) {
  const roundIsCms = roundPhoto && roundPhoto !== MISSION_PHOTO_ROUND;
  return (
    <div className="relative mx-auto aspect-[560/680] w-full max-w-[560px] shrink-0 xl:mx-0">
      {/* ISAP glow 4:6263 (22,58 508x382; svg bleeds -39.27% / -29.53%) */}
      <div className="pointer-events-none absolute left-[3.93%] top-[8.53%] h-[56.18%] w-[90.71%]" aria-hidden="true">
        <img src="/img/about/mission-glow.svg" alt="" className="absolute inset-[-39.27%_-29.53%] block h-[178.54%] w-[159.06%] max-w-none" />
      </div>
      {/* Sparkle 4:6264 */}
      <img src="/img/about/sparkle.svg" alt="" aria-hidden="true" className="absolute left-[3.21%] top-[14.12%] z-10 h-[9.41%] w-[11.43%]" />
      {/* Dot 4:6265 */}
      <img src="/img/about/dot.svg" alt="" aria-hidden="true" className="absolute left-[83.93%] top-[55.88%] h-[3.24%] w-[3.93%]" />
      {/* Dot grid 4:6266 */}
      <img src="/img/about/dot-grid.svg" alt="" aria-hidden="true" className="absolute left-[3.93%] top-[90.59%] h-[8.53%] w-[23.21%]" />
      {/* Arch outline 4:6299 */}
      <div
        aria-hidden="true"
        className="absolute left-[12.86%] top-[11.76%] h-[79.41%] w-[69.64%] border border-primary-500"
        style={{ borderRadius: ARCH_RADIUS }}
      />
      {/* Main arch photo 4:6300 */}
      <img
        src={photo || MISSION_PHOTO}
        alt="ทีมงาน Innosoft"
        className="absolute left-[8.93%] top-[16.18%] h-[79.41%] w-[69.64%] object-cover"
        style={{ borderRadius: ARCH_RADIUS }}
      />
      {/* Round photo 4:6301 */}
      <img
        src={roundPhoto || MISSION_PHOTO_ROUND}
        alt=""
        width="190"
        height="190"
        className={`absolute left-[60.71%] top-[69.12%] h-[27.94%] w-[33.93%] ${
          roundIsCms ? "rounded-full border-[6px] border-white object-cover" : ""
        }`}
      />
    </div>
  );
}

/**
 * Mission (Figma "Mission — art version" 4:6260): outlined vertical "Mission"
 * watermark, arched photo composition and 5 numbered rows.
 */
export default function MissionSection({ items, photo, roundPhoto }) {
  const rows = items && items.length ? items : MISSION_FALLBACK;

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto max-w-[1440px] px-4 py-16 md:px-page md:py-24 xl:flex xl:min-h-[1000px] xl:items-center xl:justify-end xl:gap-10 xl:py-0 xl:pl-[76px] xl:pr-16">
        {/* Ghost watermark 4:6261 (rotated 90°) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-130px] top-[-35px] hidden h-[924px] w-[320px] items-center justify-center lg:flex"
        >
          <span className="rotate-90 select-none whitespace-nowrap text-[260px] font-bold leading-[320px] text-transparent opacity-60 [-webkit-text-stroke:1px_theme(colors.secondary.200)]">
            Mission
          </span>
        </div>

        <MissionArt photo={photo} roundPhoto={roundPhoto} />

        {/* Mission content 4:6302 */}
        <div className="relative mt-12 flex min-w-0 flex-col items-start gap-7 xl:mt-0 xl:max-w-[700px] xl:flex-1">
          <SectionLabel>MISSION</SectionLabel>
          <ol className="w-full">
            {rows.map((text, i) => (
              <li
                key={i}
                className="flex items-center gap-5 border-b border-secondary-200 py-6 md:py-9"
              >
                <span className="w-16 shrink-0 text-[40px] font-light leading-[48px] text-primary-500 md:w-24 md:text-[56px] md:leading-[64px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="min-w-0 flex-1 whitespace-pre-line text-h6 font-bold text-secondary-900 md:leading-8">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
