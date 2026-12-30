import Btn from "@/components/common/Btn";
import { useContactModal } from "@/components/common/ContactModal";

/** Figma: Contact (4:6060) — dark CTA band with orange glow + network background. */
export default function HomeContactCta() {
  const { openContact } = useContactModal();

  return (
    <section className="relative overflow-hidden bg-[#1b1d27]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[1440px] -translate-x-1/2">
        <img src="/img/home/contact-glow.svg" alt="" width={920} height={760} className="absolute left-[670px] top-[-60px] h-[760px] w-[920px] max-w-none" />
        <img
          src="/img/home/contact-network.svg"
          alt=""
          width={1440}
          height={850}
          className="absolute left-0 top-[-125px] h-[850px] w-[1440px] max-w-none opacity-60 md:opacity-100"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] items-center px-4 py-20 md:px-page md:py-16 lg:min-h-[600px] lg:px-[160px]">
        <div className="flex flex-col gap-6">
          <h2 className="flex flex-col gap-2 text-[32px] font-bold leading-[44px] text-white md:text-h1">
            <span>มีไอเดียหรือโปรเจกต์ที่อยากทำให้เป็นจริงไหม?</span>
            <span>มาร่วมสร้างสิ่งนั้นไปด้วยกัน</span>
          </h2>
          <Btn size="lg" className="w-full sm:w-[250px]" onClick={() => openContact("general")}>
            เล่าไอเดียให้เราฟัง
          </Btn>
        </div>
      </div>
    </section>
  );
}
