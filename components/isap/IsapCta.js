import Btn from "@/components/common/Btn";

/**
 * S8 · CTA ท้ายหน้า (Figma 4:8885): dark band + decorative ID badge, lanyard,
 * certificate card, mentor-approved stamp and PR-merged sticker (group 4:8893).
 * Decoration coordinates are relative to the 1440px frame, offset by its left (765px).
 */

const D = "/img/isap";
const BARCODE = [
  [0, 3], [5.99, 1], [10, 2], [15, 1], [19, 4], [25.99, 1], [30, 2], [35, 3], [40.99, 1], [44.99, 2],
  [49.99, 1], [54, 3], [59.99, 2], [64.99, 1], [68.99, 4], [76, 1], [79.99, 2],
];

function Decoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-0 hidden h-full w-[675px] select-none xl:block"
    >
      {/* Panel glow */}
      <div className="absolute" style={{ left: 141.93, top: -134.33, width: 640, height: 440 }}>
        <div className="absolute" style={{ inset: "-34.09% -23.44%" }}>
          <img src={`${D}/cta-panel-glow.svg`} alt="" className="block size-full max-w-none" />
        </div>
      </div>

      {/* Certificate card (rot 8°) */}
      <div className="absolute flex items-center justify-center" style={{ left: 326.06, top: 240.67, width: 248.64, height: 180.55 }}>
        <div className="relative h-[150px] w-[230px] shrink-0 rotate-[8deg] overflow-hidden rounded-2xl bg-primary-100 shadow-[0px_16px_32px_0px_rgba(0,0,0,0.35)]">
          <p className="absolute left-[58px] top-5 text-[11px] font-semibold text-primary-500">CERTIFICATE</p>
          <p className="absolute left-[58px] top-11 whitespace-nowrap text-[20px] font-bold text-secondary-800">Innosoft ISAP</p>
          <p className="absolute left-[58px] top-[76px] w-[150px] text-[12px] text-[#5B4A40]">ผ่านการทำงานจริงกับทีม</p>
          <img src={`${D}/cert-seal.svg`} alt="" width="34" height="34" className="absolute left-[182px] top-[104px] size-[34px]" />
          <div className="absolute left-[58px] top-[124px] h-[2px] w-[110px] bg-[#D9B9A3]" />
        </div>
      </div>

      {/* Lanyard (rot 4°) */}
      <div className="absolute flex items-center justify-center" style={{ left: 232, top: -18.47, width: 42.68, height: 184.45 }}>
        <img src={`${D}/lanyard.svg`} alt="" className="block h-[182.805px] w-[30px] max-w-none shrink-0 rotate-[4deg]" />
      </div>

      {/* ID badge (rot -5°) */}
      <div className="absolute flex items-center justify-center" style={{ left: 141.93, top: 109.37, width: 234.48, height: 307.2 }}>
        <div className="relative h-[290px] w-[210px] shrink-0 -rotate-[5deg] overflow-hidden rounded-[22px] bg-white shadow-[0px_16px_32px_0px_rgba(0,0,0,0.35)]">
          <div className="absolute left-0 top-0 h-16 w-[210px] bg-primary-500" />
          <div className="absolute left-[79px] top-[14px] h-[10px] w-[52px] rounded-[5px] bg-white opacity-90" />
          <p className="absolute left-0 top-9 w-[210px] text-center text-[11px] font-semibold text-white">INNOSOFT · KMUTT</p>
          <img src={`${D}/badge-photo-placeholder.png`} alt="" width="88" height="88" className="absolute left-[61px] top-[82px] size-[88px]" />
          <img src={`${D}/badge-plus.svg`} alt="" width="30" height="30" className="absolute left-[90px] top-[111px] size-[30px]" />
          <p className="absolute left-0 top-[184px] w-[210px] text-center text-[20px] font-semibold text-[#B7BBC6]">ชื่อของคุณ</p>
          <div className="absolute left-10 top-[214px] h-[2px] w-[130px] bg-[#D9DCE3]" />
          <p className="absolute left-0 top-[224px] w-[210px] text-center text-[13px] font-bold text-secondary-800">ISAP JUNIOR</p>
          {BARCODE.map(([x, w]) => (
            <div key={x} className="absolute top-[254.11px] h-6 bg-secondary-800" style={{ left: 61.09 + x, width: w }} />
          ))}
        </div>
      </div>

      {/* Stamp · Mentor approved (rot 14°) */}
      <div className="absolute flex items-center justify-center" style={{ left: 0, top: 265.67, width: 160.01, height: 160.01 }}>
        <div className="relative size-[132px] shrink-0 rotate-[14deg] rounded-[66px] border-4 border-primary-500 opacity-95">
          <img src={`${D}/stamp-ring.svg`} alt="" width="112" height="112" className="absolute left-[6px] top-[6px] size-[112px]" />
          <p className="absolute left-[62.13px] top-[25.85px] w-[132px] -translate-x-1/2 text-center text-[12px] font-bold text-primary-500">
            MENTOR
          </p>
          <img src={`${D}/stamp-check.svg`} alt="" className="absolute left-[40.39px] top-[44.71px] h-[34px] w-[44px]" />
          <p className="absolute left-[62.58px] top-[81.4px] w-[132px] -translate-x-1/2 text-center text-[12px] font-bold text-primary-500">
            APPROVED
          </p>
        </div>
      </div>

      {/* Sticker · PR merged (rot -4°) */}
      <div className="absolute flex items-center justify-center" style={{ left: 371.93, top: 92, width: 198.1, height: 50.58 }}>
        <div className="flex shrink-0 -rotate-[4deg] items-center gap-2 rounded-full bg-white py-2 pl-[14px] pr-4 shadow-[0px_16px_32px_0px_rgba(0,0,0,0.35)]">
          <img src={`${D}/pr-dot.svg`} alt="" width="10" height="10" className="size-[10px]" />
          <span className="whitespace-nowrap text-[13px] font-semibold text-secondary-800">PR merged · Portfolio +1</span>
        </div>
      </div>
    </div>
  );
}

export default function IsapCta({ subheading, onApply, onContact }) {
  return (
    <section className="relative overflow-hidden bg-secondary-800">
      <div className="relative mx-auto flex max-w-[1440px] items-center px-4 py-16 md:px-page xl:h-[500px] xl:py-0">
        <Decoration />
        <div className="relative flex flex-col gap-10 md:pl-10">
          <div className="flex flex-col gap-3">
            <h2 className="text-[32px] font-bold leading-[44px] text-white md:text-h1">
              พร้อมลอง<span className="text-primary-500">ทำงานจริง</span>หรือยัง?
            </h2>
            {subheading && (
              <p className="text-h6 font-semibold text-secondary-300">{subheading}</p>
            )}
          </div>
          <div className="flex flex-col gap-[14px] sm:flex-row sm:items-center">
            <Btn onClick={onApply} size="lg" arrow className="w-full sm:w-[300px]">
              มาเริ่มต้นกับ ISAP
            </Btn>
            <button
              type="button"
              onClick={onContact}
              className="inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full border-[1.5px] border-secondary-200 bg-white px-5 text-h6 font-semibold text-neutral-1000 transition-colors hover:border-primary-500 hover:text-primary-500 sm:w-[180px]"
            >
              คุยกับเรา
              <img src={`${D}/icon-comment.svg`} alt="" width="24" height="24" className="size-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
