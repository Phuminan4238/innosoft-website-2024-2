import Btn from "@/components/common/Btn";
import { useContactModal } from "@/components/common/ContactModal";

/*
 * Sticky notes + tape (Figma 4:9852 … 4:9863). Coordinates are the rotated bounding
 * boxes relative to the cluster origin (panel x = 714.16), inner card size 190x130.
 */
const NOTES = [
  { key: "n1", left: 0, top: 76, w: 204.43, h: 152.19, rotate: "rotate-[7deg]", bg: "bg-primary-100", tag: "text-primary-500", title: "text-neutral-1000", label: "Idea 01", text: "ระบบจอง\nห้องประชุม" },
  { key: "n2", left: 215.84, top: 26.75, w: 198.61, h: 142.94, rotate: "-rotate-[4deg]", bg: "bg-secondary-200", tag: "text-primary-500", title: "text-neutral-1000", label: "Idea 02", text: "Software ติดตามงานทีม" },
  { key: "n3", left: 289.04, top: 196, w: 196.54, h: 139.77, rotate: "rotate-[3deg]", bg: "bg-primary-500", tag: "text-white/85", title: "text-white", label: "Idea 03", text: "พัฒนาเว็บองค์กร" },
];
const TAPES = [
  { key: "t1", left: 83.84, top: 76, w: 54.76, h: 18.8, rotate: "rotate-[3deg]" },
  { key: "t2", left: 365.84, top: 189.06, w: 54.27, h: 16.94, rotate: "-rotate-[1deg]" },
  { key: "t3", left: 280.84, top: 22, w: 55.7, h: 23.36, rotate: "-rotate-[8deg]" },
];

const box = ({ left, top, w, h }) => ({ left, top, width: w, height: h });

/** "CTA option D — sticky notes" (Figma 4:9849). */
export default function IdeaCta() {
  const { openContact } = useContactModal();

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-page md:py-[70px]">
        {/* CTA panel 4:9850 */}
        <div className="relative overflow-hidden rounded-[40px] bg-secondary-800 px-6 py-12 md:px-20 xl:flex xl:min-h-[360px] xl:items-center xl:py-[66px] xl:pr-[566px]">
          {/* Panel glow 4:9851 (640x440 at 720,-190; svg bleeds 150px) */}
          <img
            src="/img/services/cta-panel-glow.svg"
            alt=""
            aria-hidden="true"
            width="940"
            height="740"
            className="pointer-events-none absolute right-[-230px] top-[-340px] h-[740px] w-[940px] max-w-none"
          />

          {/* Notes cluster (desktop only) */}
          <div aria-hidden="true" className="absolute right-0 top-0 hidden h-full w-[566px] xl:block">
            {NOTES.map((n) => (
              <div key={n.key} className="absolute flex items-center justify-center" style={box(n)}>
                <div
                  className={`flex h-[130px] w-[190px] flex-none flex-col items-start gap-2.5 overflow-hidden rounded-[10px] pb-5 pl-[22px] pr-5 pt-6 shadow-[0px_14px_26px_-6px_rgba(0,0,0,0.3)] ${n.rotate} ${n.bg}`}
                >
                  <span className={`whitespace-nowrap text-label font-medium ${n.tag}`}>{n.label}</span>
                  <span className={`whitespace-pre-line text-h6 font-bold ${n.title}`}>{n.text}</span>
                </div>
              </div>
            ))}
            {TAPES.map((t) => (
              <div key={t.key} className="absolute flex items-center justify-center" style={box(t)}>
                <div className={`h-4 w-[54px] flex-none rounded-[2px] bg-white/45 ${t.rotate}`} />
              </div>
            ))}
          </div>

          {/* Copy 4:9865 */}
          <div className="relative flex flex-col items-start gap-7">
            <h2 className="text-h3 font-bold text-white md:text-h1">มีไอเดียในใจให้เราได้ร่วมสร้าง</h2>
            <p className="max-w-[520px] text-h6 font-semibold text-white/[0.72]">
              ทุกความเป็นไปได้เริ่มต้นจากไอเดีย มาร่วมค้นหาคำตอบและสร้างสรรค์สิ่งใหม่ไปกับ INNOSOFT
            </p>
            <Btn size="lg" arrow className="w-full sm:w-[320px]" onClick={() => openContact("idea")}>
              มาเริ่มสร้างสิ่งใหม่กัน
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
