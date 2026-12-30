import Btn from "@/components/common/Btn";

/**
 * S1 · Hero (Figma 4:6315) and its closed-recruitment variant (Figma 4:8940).
 */
export default function IsapHero({ isOpen, facts, closedTitle, closedSubtitle, heroImage, onApply, onDetails }) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-4 py-12 md:px-page lg:min-h-[810px] lg:flex-row lg:justify-between lg:gap-12 lg:py-20">
        <div className={`flex w-full flex-col lg:max-w-[564px] ${isOpen ? "gap-12 lg:gap-16" : "gap-10"}`}>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 text-neutral-1000">
              <h1 className="text-[36px] font-bold leading-[48px] md:text-h1">
                ลองเป็น<span className="text-primary-500"> Junior ตัวจริง</span>
                <br />
                ก่อนเรียนจบ
              </h1>
              <p className="text-h6 font-semibold">
                ทำงานจริงกับโปรเจกต์จริงของ มจธ.
                <br />
                ได้ผลงานและประสบการณ์ที่ใช้สมัครงานได้
              </p>
            </div>

            {isOpen ? (
              <div className="flex flex-col gap-[14px] sm:flex-row sm:items-center">
                <Btn onClick={onApply} size="lg" arrow className="w-full sm:w-[300px]">
                  สมัครเข้าร่วม ISAP
                </Btn>
                <Btn onClick={onDetails} variant="dark" size="lg" className="w-full sm:w-[250px]">
                  ดูรายละเอียดโครงการ
                </Btn>
              </div>
            ) : (
              <div className="flex">
                <Btn onClick={onDetails} size="lg" arrow className="w-full sm:w-[300px]">
                  ดูรายละเอียดโครงการ
                </Btn>
              </div>
            )}
          </div>

          {isOpen ? facts.length > 0 && (
            <dl className="flex flex-wrap gap-x-11 gap-y-6">
              {facts.map((f, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <dt className="order-2 text-[18px] font-medium leading-6 text-[#6B7080]">{f.label}</dt>
                  <dd className="order-1 text-h5 font-bold text-neutral-1000">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="flex flex-col gap-2 rounded-2xl px-5 py-3 font-medium">
              <p className="text-[18px] leading-6 text-secondary-600">{closedTitle}</p>
              <p className="text-body text-[#6B7080]">{closedSubtitle}</p>
            </div>
          )}
        </div>

        <div className="relative aspect-[576/400] w-full shrink-0 overflow-hidden rounded-[24px] lg:h-[400px] lg:w-[576px]">
          <img
            src={heroImage}
            alt="นักศึกษา ISAP ทำงานร่วมกับทีม Innosoft"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
