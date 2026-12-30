/**
 * "ISAP คืออะไร" (Figma 4:6335): intro + tag, 4 "ISAP card" steps on a journey path
 * with puzzle-piece decorations, then "ใครสมัครได้บ้าง?" requirement cards.
 * Decorations are positioned in Figma 1440px-frame coordinates and only shown on desktop.
 */

const D = "/img/isap";

// Card styles in Figma order: dark / peach / white / dark
const CARD_STYLES = [
  { body: "bg-secondary-900 px-8 py-10", num: "text-primary-400", title: "text-white", desc: "text-secondary-300" },
  { body: "bg-primary-200 px-8 py-10", num: "text-primary-400", title: "text-secondary-900", desc: "text-secondary-600" },
  { body: "bg-white p-11", num: "text-primary-200", title: "text-primary-500", desc: "text-secondary-600" },
  { body: "bg-secondary-900 p-11", num: "text-primary-400", title: "text-white", desc: "text-secondary-300" },
];
// Offsets + tilt that reproduce the absolute layout of 4:6358 inside a 2-column grid (xl+)
const CARD_POS = [
  "xl:pl-[42px] xl:pt-[12px] xl:-rotate-[1.2deg]",
  "xl:pl-[41px] xl:pt-[49px] xl:rotate-[1.5deg]",
  "xl:pl-[43px] xl:pt-[11px] xl:rotate-1",
  "xl:pl-[12px] xl:pt-[44px] xl:-rotate-[1.34deg]",
];

// Requirement cards: white / black / orange
const REQ_STYLES = [
  { body: "border border-secondary-200 bg-white", title: "text-primary-500", desc: "text-secondary-600", tilt: "lg:-rotate-1" },
  { body: "bg-secondary-900", title: "text-white", desc: "text-secondary-300", tilt: "lg:rotate-[1.2deg]" },
  { body: "bg-primary-200", title: "text-neutral-1000", desc: "text-secondary-600", tilt: "lg:-rotate-[1.2deg]" },
];

/** Decorative piece: `box` = rotated bounding box from Figma, `size` = unrotated piece. */
function Piece({ src, left, top, box, w, h = w, rotate, className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute flex items-center justify-center ${className}`}
      style={{ left, top, width: box, height: box }}
    >
      <img src={src} alt="" className="block max-w-none shrink-0" style={{ width: w, height: h, transform: `rotate(${rotate}deg)` }} />
    </div>
  );
}

/** Ghost piece PNGs sit inside a 102px frame at (19, 2.36). */
function GhostPiece({ src, left, top, box, rotate, frame = 102, size = 80.6, offset = [19, 2.36] }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute flex items-center justify-center"
      style={{ left, top, width: box, height: box }}
    >
      <div className="relative shrink-0" style={{ width: frame, height: frame, transform: `rotate(${rotate}deg)` }}>
        <img src={src} alt="" className="absolute block max-w-none" style={{ left: offset[0], top: offset[1], width: size, height: size }} />
      </div>
    </div>
  );
}

function Glow({ src, left, top, w, h, inset }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute" style={{ left, top, width: w, height: h }}>
      <div className="absolute" style={{ inset }}>
        <img src={src} alt="" className="block size-full max-w-none" />
      </div>
    </div>
  );
}

function CheckBadge() {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-500">
      <img src={`${D}/check-white.svg`} alt="" width="20" height="20" className="size-5" />
    </span>
  );
}

export default function IsapAbout({ id, whatYouDo, requirements }) {
  return (
    <section
      id={id}
      className="relative scroll-mt-24 overflow-hidden"
      style={{ backgroundImage: "linear-gradient(180deg, #FFFBF8 0%, #FFF6F0 50%, #FFF4ED 100%)" }}
    >
      {/* Background layers (under the white fade) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="relative mx-auto h-full max-w-[1440px]">
          <Glow src={`${D}/glow-center-peach.svg`} left={380} top={520} w={720} h={420} inset="-40.48% -23.61%" />
          <Glow src={`${D}/glow-top-right.svg`} left={980} top={-90} w={560} h={420} inset="-35.71% -26.79%" />
          <Glow src={`${D}/glow-isap.svg`} left={-71} top={828} w={515} h={403} inset="-37.22% -29.13%" />
          <Piece src={`${D}/piece-loose-dark.svg`} left={1275} top={649} box={117.16} w={90} rotate={22} />
          <Piece src={`${D}/piece-about-to-connect.svg`} left={591} top={276} box={132.72} w={116} rotate={-9} />
          <Piece src={`${D}/piece-connected-2.svg`} left={1348} top={158} box={155.02} w={116} rotate={115.9} />
          <Piece src={`${D}/piece-connected-3.svg`} left={856} top={1119} box={99.35} w={74.3} h={74.36} rotate={115.9} />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0) 22%, rgba(255,255,255,0) 72%, #FFFFFF 100%)",
        }}
      />
      {/* Journey path + foreground pieces */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
        <div className="relative mx-auto h-full max-w-[1440px]">
          <div className="absolute" style={{ left: 33, top: 397, width: 1346, height: 296 }}>
            <div className="absolute" style={{ inset: "-0.49% -0.11% -0.51% -0.11%" }}>
              <img src={`${D}/journey-path.svg`} alt="" className="block size-full max-w-none" />
            </div>
          </div>
          <GhostPiece src={`${D}/piece-ghost.png`} left={-46.98} top={-2.98} box={133.62} rotate={112.87} />
          <GhostPiece src={`${D}/piece-ghost.png`} left={61} top={987} box={123.65} rotate={14} />
          <Piece src={`${D}/piece-loose-dark.svg`} left={-40.64} top={1211.36} box={124.44} w={90} rotate={-57.13} />
          <GhostPiece
            src={`${D}/piece-ghost-sm.png`}
            left={1358}
            top={1385}
            box={95.79}
            rotate={119.25}
            frame={70.376}
            size={66.376}
            offset={[2, 2]}
          />
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-16 md:px-page">
        {/* Sticker · ISAP (4:6367) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-6 flex size-[96px] items-center justify-center md:right-page xl:right-[91.5px] xl:top-[41px] xl:size-[145.47px]"
        >
          <div className="relative flex size-[80px] -rotate-[14deg] items-center justify-center xl:size-[120px]">
            <img src={`${D}/sticker-star.svg`} alt="" className="absolute inset-0 size-full" />
            <span className="relative text-h6 font-bold text-white xl:text-h5">ISAP</span>
          </div>
        </div>

        {/* Intro (4:6350) */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-start gap-3 pr-24 lg:pr-0">
            <h2 className="text-[32px] font-bold leading-[42px] text-neutral-1000 md:text-h2">ISAP คืออะไร</h2>
            <span className="rounded-full border-[1.5px] border-primary-200 bg-primary-50 px-4 py-2 text-[14px] font-medium leading-5 text-primary-500 sm:text-[18px] sm:leading-6">
              INNOSOFT STUDENT ASSOCIATE PROGRAM
            </span>
          </div>
          <div className="relative max-w-[843px] pb-[9px] pr-2">
            <div aria-hidden="true" className="absolute bottom-0 left-2 right-0 top-[9px] bg-secondary-300" />
            <p className="relative bg-primary-100 px-4 py-1 text-[18px] font-semibold leading-7 text-neutral-1000 md:text-h6 md:font-semibold">
              ISAP คือโครงการที่เปิดให้นักศึกษาเข้ามาร่วมทีมกับศูนย์ Innosoft ทำงานกับโจทย์จริงจากหน่วยงาน
              ได้เรียนรู้ workflow การทำงานเป็นทีม ตั้งแต่รับโจทย์ ออกแบบ พัฒนา จนส่งมอบ
            </p>
          </div>
        </div>

        <h3 className="text-[24px] font-bold leading-8 text-secondary-900 md:text-h4 md:leading-10">
          ประสบการณ์ที่นำไปใช้ต่อได้จริง
        </h3>

        {/* Cards row (4:6358) */}
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-2 xl:gap-0 xl:pb-[27px]">
          <Piece
            src={`${D}/piece-connected-4.svg`}
            left="41.1%"
            top={309}
            box={155.02}
            w={116}
            rotate={115.9}
            className="hidden xl:flex"
          />
          {whatYouDo.map((item, i) => {
            const s = CARD_STYLES[i % CARD_STYLES.length];
            return (
              <div key={i} className={`relative ${CARD_POS[i % CARD_POS.length]}`}>
                <article
                  className={`flex h-full flex-col gap-5 overflow-hidden rounded-[24px] xl:h-auto xl:min-h-[300px] xl:max-w-[550px] ${s.body}`}
                >
                  <p className={`text-[48px] font-bold leading-[48px] md:text-[64px] md:leading-[64px] ${s.num}`}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="flex flex-col gap-4">
                    <h4 className={`text-[24px] font-bold leading-8 md:text-h4 ${s.title}`}>{item.title}</h4>
                    {item.description && (
                      <p className={`text-[18px] font-medium leading-6 ${s.desc}`}>{item.description}</p>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <h3 className="text-[28px] font-bold leading-[42px] text-neutral-1000 md:text-h3">
          ใคร<span className="text-primary-500">สมัคร</span>ได้บ้าง?
        </h3>

        {/* Requirement cards (4:6373) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-9">
          {requirements.map((r, i) => {
            const s = REQ_STYLES[i % REQ_STYLES.length];
            return (
              <article
                key={i}
                className={`flex min-h-[208px] flex-col gap-5 overflow-hidden rounded-[24px] p-8 ${s.body} ${s.tilt}`}
              >
                <CheckBadge />
                <div className="flex flex-col gap-3">
                  <h4 className={`text-[22px] font-bold leading-8 ${s.title}`}>{r.title}</h4>
                  {r.description && <p className={`text-body font-medium ${s.desc}`}>{r.description}</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
