import SectionLabel from "./SectionLabel";

/** Figma copy for 4:6257 — used when Strapi has no Vision entry. */
export const VISION_FALLBACK =
  "มุ่งสู่ความเป็นเลิศด้านวิทยาศาสตร์ เทคโนโลยี และนวัตกรรม (STI) ของมหาวิทยาลัยเทคโนโลยี พระจอมเกล้าธนบุรี เพื่อผลิตผลงาน และกำลังบุคคลที่มีคุณภาพสูง ตอบโจทย์ภาคธุรกิจ อุตสาหกรรม และสังคม ตลอดจนขับเคลื่อนมหาวิทยาลัยด้วยข้อมูล (Data Driven University)";

// The Figma highlight starts at this phrase. CMS text has no highlight markup, so we
// only highlight when the same phrase appears; otherwise the statement stays plain.
const HIGHLIGHT_FROM = "เพื่อผลิตผลงาน";

function splitHighlight(text) {
  const i = text.indexOf(HIGHLIGHT_FROM);
  if (i <= 0) return [text, ""];
  return [text.slice(0, i), text.slice(i)];
}

/**
 * Vision (Figma "Vision E — peach wash" 4:6252): big outlined quote mark, label,
 * statement with highlighted second half, outlined "Vision" watermark.
 */
export default function VisionSection({ statement }) {
  const text = (statement || VISION_FALLBACK).trim();
  const [plain, highlight] = splitHighlight(text);

  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(180deg, #FFFFFF 0%, #FEE4D2 49.03%, rgba(254,228,210,0.7) 65.03%, rgba(254,228,210,0.4) 89.55%, rgba(255,255,255,0) 104.05%)",
      }}
    >
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-center px-4 py-28 md:min-h-[950px] md:px-page md:py-32">
        {/* Ghost quote (4:6259) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-20px] -translate-x-1/2 select-none text-[220px] font-bold leading-[330px] text-transparent [-webkit-text-stroke:1px_theme(colors.primary.200)] md:left-[calc(50%-108px)] md:top-[-40px] md:translate-x-0 md:text-[400px] md:leading-[600px]"
        >
          “
        </span>
        {/* Ghost watermark (4:6258) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-90px] left-[21px] select-none whitespace-nowrap text-[140px] font-bold leading-[175px] text-transparent [-webkit-text-stroke:1px_theme(colors.primary.200)] md:bottom-[-123px] md:text-[300px] md:leading-[375px]"
        >
          Vision
        </span>

        {/* Vision content (4:6253) */}
        <div className="relative flex w-full max-w-[991px] flex-col items-start gap-7">
          <SectionLabel>VISION</SectionLabel>
          <p className="text-h5 font-bold text-neutral-1000 md:text-[32px] md:leading-[64px]">
            {plain}
            {highlight && <span className="text-primary-500">{highlight}</span>}
          </p>
        </div>
      </div>
    </section>
  );
}
