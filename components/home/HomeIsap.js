import Btn from "@/components/common/Btn";

/** "ISAP card" variants (Black / Orange / White) used in Why ISAP (4:6057 / 4:6059 / 4:6058). */
const PILLARS = [
  {
    num: "01",
    title: "ลงมือทำงานจริง",
    desc: "ก้าวออกจากห้องเรียน มาลองทำงานจริงและเรียนรู้กระบวนการทำงานในสถานการณ์จริง",
    card: "bg-secondary-900",
    numCls: "text-primary-400",
    titleCls: "text-white",
    descCls: "text-secondary-300",
    tilt: "lg:rotate-[2.5deg] lg:mt-[47px]",
  },
  {
    num: "02",
    title: "ทดลองทำงานในบทบาท Junior",
    desc: "นำความรู้ที่เรียนมาใช้ในการทำงาน พร้อมสัมผัสประสบการณ์และความรับผิดชอบในแต่ละวัน",
    card: "bg-primary-200",
    numCls: "text-primary-400",
    titleCls: "text-neutral-1000",
    descCls: "text-secondary-600",
    tilt: "lg:-rotate-2 lg:mt-[19px] lg:z-10",
  },
  {
    num: "03",
    title: "ค้นหาเส้นทางที่ใช่",
    desc: "ค้นพบสิ่งที่คุณสนใจ จุดแข็งของตัวเอง และทักษะที่อยากพัฒนาต่อไป",
    card: "bg-white",
    numCls: "text-secondary-400",
    titleCls: "text-primary-500",
    descCls: "text-secondary-600",
    tilt: "lg:rotate-[1.5deg] lg:mt-[43px]",
  },
];

/** Figma: Blog + ISAP (4:6003) — ISAP introduction (4:6040) + Why ISAP (4:6054). */
export default function HomeIsap() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundImage: "linear-gradient(180deg, #fffbf8 0%, #fff6f0 50%, #fff4ed 100%)" }}
    >
      {/* Decorations, positioned on the 1440 design frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
        <img src="/img/home/isap-glow.svg" alt="" width={860} height={740} className="absolute left-[629px] top-[326px] h-[740px] w-[860px] max-w-none" />
        <p className="text-outline absolute left-[-6px] top-[851px] hidden select-none whitespace-nowrap text-[340px] font-bold leading-normal opacity-40 md:block">
          ISAP
        </p>
        <img src="/img/deco/dot-grid.svg" alt="" width={130} height={58} className="absolute left-[1214px] top-[460px] hidden h-[58px] w-[130px] md:block" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[140px] bg-gradient-to-b from-white to-white/0" />

      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-16 md:px-page">
        {/* ISAP introduction (4:6040) */}
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-6">
          <div className="flex w-full max-w-[600px] flex-col gap-10">
            <div className="flex flex-col gap-4 text-neutral-1000">
              <h2 className="text-[28px] font-bold leading-[38px] md:text-h3">
                สัมผัสประสบการณ์การเป็น Junior
                <br />
                เริ่มต้นได้ที่ ISAP
              </h2>
              <p className="text-h6 font-semibold">
                สัมผัสประสบการณ์การทำงานจริงตั้งแต่ยังเรียนอยู่ ISAP เปิดโอกาสให้นักศึกษาได้นำความรู้และทักษะที่มีมาลงมือทำงานจริง
                พร้อมเรียนรู้จากประสบการณ์ตรง
              </p>
            </div>
            <Btn href="/isap" size="lg" className="w-full sm:w-[400px]">
              สัมผัสประสบการณ์ไปกับ ISAP
            </Btn>
          </div>

          {/* Photo stack: outline (-1.5°) + photo (2.5°) + star sticker */}
          <div className="relative w-full max-w-[593px] shrink-0 px-2 sm:px-0 lg:h-[425px]">
            <div className="relative mx-auto aspect-[576/400] w-full max-w-[576px] lg:mt-3">
              <div className="absolute inset-0 translate-x-[6px] translate-y-[18px] -rotate-[1.5deg] rounded-[24px] border-2 border-primary-500/[0.55]" />
              <div className="absolute inset-0 rotate-[2.5deg] overflow-hidden rounded-[24px]">
                <img src="/img/home/isap-photo.jpg" alt="นักศึกษา ISAP ทำงานร่วมกับทีม" loading="lazy" className="absolute inset-0 size-full object-cover" />
                <span className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-[0px_8px_20px_0px_rgba(0,0,0,0.12)] md:bottom-[29px] md:right-[29px]">
                  <img src="/img/home/isap-badge-dot.svg" alt="" width={8} height={8} className="size-2" />
                  <span className="whitespace-nowrap text-body font-medium text-neutral-1000">Learn by doing</span>
                </span>
              </div>
            </div>
            <div className="absolute -left-2 -top-8 flex size-[100px] -rotate-[14deg] items-center justify-center sm:size-[120px] lg:left-[-36px] lg:top-[36px]">
              <img src="/img/home/isap-star.svg" alt="" width={120} height={120} className="absolute inset-0 size-full" />
              <span className="relative text-[20px] font-bold leading-normal text-white sm:text-h5">ISAP</span>
            </div>
          </div>
        </div>

        {/* Why ISAP (4:6054) */}
        <div className="flex flex-col gap-5">
          <h3 className="text-h5 font-bold text-neutral-1000">ประสบการณ์ที่คุณจะได้รับ</h3>
          <div className="flex flex-col items-center gap-6 lg:h-[353px] lg:flex-row lg:items-start lg:justify-center lg:gap-0">
            {PILLARS.map((p, i) => (
              <div
                key={p.num}
                className={`relative flex w-full max-w-[410px] flex-col gap-5 rounded-[24px] p-8 transition-transform duration-300 hover:-translate-y-2 lg:h-[262px] lg:w-[410px] lg:shrink-0 ${
                  i > 0 ? "lg:-ml-1" : ""
                } ${p.card} ${p.tilt}`}
              >
                <p className={`text-h1 font-bold ${p.numCls}`}>{p.num}</p>
                <div className="flex flex-col gap-3">
                  <p className={`text-h5 font-bold ${p.titleCls}`}>{p.title}</p>
                  <p className={`text-[18px] font-medium leading-6 ${p.descCls}`}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
