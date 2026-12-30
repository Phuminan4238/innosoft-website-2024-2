import Btn from "@/components/common/Btn";
import { useContactModal } from "@/components/common/ContactModal";

/** Figma: Landing / Hero (4:3262) — constellation background (4:3263) + hero message (4:3444). */
export default function HomeHero() {
  const { openContact } = useContactModal();

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Constellation — static background (1440x850, anchored to the 1440 design frame) */}
      <img
        src="/img/home/hero-constellation.svg"
        alt=""
        aria-hidden="true"
        width={1440}
        height={850}
        className="pointer-events-none absolute left-1/2 top-0 h-[850px] w-[1440px] max-w-none -translate-x-1/2 select-none opacity-40 md:opacity-100"
      />

      <div className="relative mx-auto flex max-w-[1440px] items-center px-4 pb-16 pt-20 md:px-page lg:min-h-[850px]">
        <div className="flex w-full max-w-[464px] flex-col gap-10">
          <div className="flex flex-col gap-4 text-neutral-1000">
            <h1 className="text-[36px] font-bold leading-[48px] md:text-h1">
              เปลี่ยนความท้าทาย
              <br />
              ให้เป็นสิ่งที่<span className="text-primary-500">ใช้งานได้จริง</span>
            </h1>
            <p className="text-h6 font-semibold">
              ไม่ว่าจะเป็นไอเดียหรือปัญหาที่อยากแก้
              <br />
              เราพร้อมช่วยคิด ออกแบบ และพัฒนาให้เกิดขึ้นจริง
            </p>
          </div>

          <div className="flex flex-col gap-[14px] sm:flex-row sm:items-center">
            <Btn size="lg" className="w-full sm:w-[250px]" onClick={() => openContact("general")}>
              มาคุยไอเดียกัน
              <img src="/img/home/icon-bulb.svg" alt="" width={24} height={24} className="size-6 shrink-0" />
            </Btn>
            <Btn href="/project" variant="dark" size="lg" className="w-full sm:w-[200px]">
              ดูผลงานของเรา
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
