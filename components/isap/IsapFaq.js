import { useState } from "react";

/** FAQ (Figma 4:8877): accordion, first item open by default, ghost "FAQ" watermark. */
export default function IsapFaq({ faqs }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-8 px-4 py-16 md:px-page lg:min-h-[583px] lg:flex-row lg:items-start lg:justify-between lg:py-24">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute left-[53px] top-[256.67px] hidden select-none whitespace-nowrap text-[260px] font-bold leading-[320px] lg:block"
          style={{ color: "transparent", WebkitTextStroke: "1.5px #E1E3E8" }}
        >
          FAQ
        </p>
        <h2 className="relative shrink-0 text-[32px] font-bold leading-[42px] text-neutral-1000 md:text-[40px] md:leading-[56px]">
          คำถามที่พบบ่อย
        </h2>
        <div className="relative flex w-full flex-col gap-2 lg:w-[750px]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const panelId = `isap-faq-${i}`;
            return (
              <div key={i} className="flex flex-col border-b border-secondary-200 py-5">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span
                    className={`text-[20px] font-bold leading-7 transition-colors md:text-h5 ${
                      isOpen ? "text-primary-500" : "text-neutral-1000 hover:text-primary-500"
                    }`}
                  >
                    {f.question}
                  </span>
                  <img
                    src={isOpen ? "/img/isap/faq-minus.svg" : "/img/isap/faq-plus.svg"}
                    alt=""
                    width="24"
                    height="24"
                    className="size-6 shrink-0"
                  />
                </button>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-line pt-3 text-[18px] font-medium leading-6 text-secondary-600">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
