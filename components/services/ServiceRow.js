import Btn from "@/components/common/Btn";
import { useContactModal, variantForCategory } from "@/components/common/ContactModal";

/*
 * Decorations are positioned relative to the 570x425 photo (Figma "rCloud computing
 * infrastructure" 4:9716 etc.) and expressed as percentages so they scale with it.
 *  - image right (4:9672 / 4:9761): glow 4:9673, dot grid 4:9674, outline 4:9707 (-1.5°)
 *  - image left  (4:9717 / 4:9805): glow 4:9718, dot grid 4:9719, outline 4:9752 (+0.74°)
 */
const DECOR = {
  right: {
    glow: "left-[-27.19%]",
    dots: "left-[-8.25%]",
    outline: "left-[2.98%] top-[13.41%] -rotate-[1.5deg]",
  },
  left: {
    glow: "left-[-65.79%]",
    dots: "left-[87.02%]",
    outline: "left-[-4.65%] top-[11.06%] rotate-[0.74deg]",
  },
};

/** One alternating service row (Figma 4:9672 / 4:9717 / 4:9761 / 4:9805). */
export default function ServiceRow({ service, imageLeft = false, first = false }) {
  const { openContact } = useContactModal();
  const { id, topic, category, headline, content, image, ctaLabel, contact } = service;
  const d = imageLeft ? DECOR.left : DECOR.right;

  return (
    <section id={id} className="relative scroll-mt-[84px] overflow-hidden">
      {/* Top fade 4:9708 (first row only, blends the glow under the navbar) */}
      {first && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[140px] bg-gradient-to-b from-white to-white/0"
        />
      )}
      <div
        className={`relative mx-auto flex max-w-[1440px] flex-col items-center gap-12 px-4 py-16 md:px-page lg:min-h-[700px] lg:justify-center lg:gap-12 xl:gap-20 ${
          imageLeft ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        {/* Service overview */}
        <div className="relative z-[2] flex w-full flex-col items-start gap-10 lg:max-w-[584px] lg:flex-1">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-h2 font-bold text-primary-500">{topic}</h2>
              {headline && (
                <p className="whitespace-pre-line text-h4 font-bold text-neutral-1000">{headline}</p>
              )}
            </div>
            {content && (
              <p className="max-w-[540px] whitespace-pre-line text-body text-neutral-600">{content}</p>
            )}
          </div>
          <Btn
            size="lg"
            arrow
            className="w-full sm:w-[320px]"
            onClick={() => openContact(variantForCategory(category), contact || null)}
          >
            {ctaLabel}
          </Btn>
        </div>

        {/* Photo + decorations */}
        <div className="relative aspect-[570/425] w-full max-w-[570px] shrink-0 lg:flex-1">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-[-48.82%] z-0 h-[207.06%] w-[192.98%] ${d.glow}`}
          >
            <img src="/img/services/photo-glow.svg" alt="" className="block h-full w-full max-w-none" />
          </div>
          <img
            src="/img/services/dot-grid.svg"
            alt=""
            aria-hidden="true"
            width="130"
            height="58"
            className={`absolute top-[-6.71%] z-[2] hidden h-[58px] w-[130px] max-w-none sm:block ${d.dots}`}
          />
          <div
            aria-hidden="true"
            className={`absolute z-[2] h-[94.12%] w-[101.05%] rounded-[24px] border-2 border-primary-500/55 ${d.outline}`}
          />
          <img
            src={image}
            alt={topic}
            className="relative z-[2] h-full w-full rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
