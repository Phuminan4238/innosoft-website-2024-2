import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

/**
 * Team member popup (Figma "Team Popup" 19:4732 over a 40% black overlay, frame 19:4642).
 * Left: hanging ID badge illustration (lanyard, peach backing card, INNOSOFT · KMUTT badge
 * with member photo + barcode, stamp showing the member's `tag`). Right: profile + contacts.
 */

const CHANNELS = [
  { key: "linkedin", label: "LinkedIn", icon: "/img/teams/icon-linkedin.svg" },
  { key: "github", label: "GitHub", icon: "/img/teams/icon-github.svg" },
  { key: "facebook", label: "Facebook", icon: "/img/teams/icon-facebook.svg" },
  { key: "instagram", label: "Instagram", icon: "/img/teams/icon-instagram.svg" },
  { key: "website", label: "Website", icon: "/img/teams/icon-website.svg" },
];

// Decorative barcode bars [x, width] (Figma 400:1699).
const BARCODE = [
  [20, 3], [26, 1], [30, 2], [35, 1], [39, 4], [46, 1], [50, 2], [55, 3], [61, 1],
  [65, 2], [70, 1], [74, 3], [80, 2], [85, 1], [89, 4], [96, 1], [100, 2],
];

/** Stamp text: multi-word tags become initials ("Board of Management" → "BOM"). */
function stampText(tag) {
  const t = (tag || "").trim();
  if (!t) return "";
  const words = t.split(/\s+/);
  return words.length > 1 ? words.map((w) => w[0]).join("").toUpperCase() : t;
}

const withProtocol = (url) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

function BadgeIllustration({ photo, name, tag }) {
  const stamp = stampText(tag);
  const stampSize = stamp.length <= 3 ? "text-[32px] leading-[42px]" : stamp.length <= 6 ? "text-[22px] leading-[42px]" : "text-[16px] leading-[42px]";
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Warm studio glow */}
      <img src="/img/teams/popup-glow.svg" alt="" className="absolute left-[-250px] top-[-301px] h-[820px] w-[910px] max-w-none" />

      {/* Peach backing card */}
      <div className="absolute left-[14.35px] top-[101px] flex h-[379.687px] w-[305.679px] items-center justify-center">
        <div className="h-[350px] w-[265px] rotate-[7deg] rounded-[10px] bg-primary-100 opacity-90" />
      </div>

      {/* Orange lanyard + stitch */}
      <div className="absolute left-[192px] top-[-32px] flex h-[140.747px] w-[38.398px] items-center justify-center">
        <div className="h-[139px] w-6 -rotate-6 bg-primary-500" />
      </div>
      <div className="absolute left-[199px] top-[-29.7px] flex h-[135.464px] w-[16.205px] items-center justify-center">
        <div className="h-[136px] w-0.5 -rotate-6 bg-primary-100" />
      </div>

      {/* ID badge */}
      <div className="absolute left-[83px] top-[65.78px] flex h-[384.262px] w-[305.942px] items-center justify-center">
        <div className="relative h-[358px] w-[270px] -rotate-6 overflow-hidden rounded-[10px] bg-white shadow-center">
          <div className="absolute left-0 top-0 h-16 w-[270px] bg-primary-500" />
          <div className="absolute left-[108px] top-3 h-[7px] w-[54px] rounded-full bg-secondary-800" />
          <p className="absolute left-0 top-8 w-[270px] text-center text-label font-medium text-secondary-800">
            INNOSOFT · KMUTT
          </p>
          <div className="absolute left-5 top-20 h-[220px] w-[230px] overflow-hidden rounded-[8px] bg-[#F5F5F5]">
            {photo && <img src={photo} alt={name} className="absolute inset-0 size-full object-cover" />}
            <div className="absolute left-4 top-4 h-0.5 w-5 bg-primary-500" />
            <div className="absolute left-4 top-4 h-5 w-0.5 bg-primary-500" />
            <div className="absolute left-[194px] top-[202px] h-0.5 w-5 bg-primary-500" />
            <div className="absolute left-[212px] top-[184px] h-5 w-0.5 bg-primary-500" />
          </div>
          <div className="absolute left-0 top-[316px] h-6 w-[110px] rotate-[-0.43deg]">
            {BARCODE.map(([x, w]) => (
              <div key={x} className="absolute top-0 h-6 bg-secondary-800" style={{ left: x, width: w }} />
            ))}
          </div>
        </div>
      </div>

      {/* INNOSOFT / People stamp — text from `tag` */}
      {stamp && (
        <div className="absolute left-[251.5px] top-[344px] flex size-[128.379px] items-center justify-center">
          <div className="relative size-[108.24px] rotate-12 rounded-[54.12px] border-[3.28px] border-primary-500 opacity-95">
            <img src="/img/teams/stamp-ring.svg" alt="" className="absolute left-[4.92px] top-[4.92px] size-[91.84px] max-w-none" />
            <p className="absolute left-[-3.28px] top-[15.72px] w-[108.24px] text-center text-[12px] leading-[18px] text-primary-500">INNOSOFT</p>
            <p className={`absolute left-[-3.28px] top-[32.72px] w-[108.24px] whitespace-nowrap text-center font-bold text-primary-500 ${stampSize}`}>
              {stamp}
            </p>
            <p className="absolute left-[-3.28px] top-[71.72px] w-[108.24px] text-center text-[12px] leading-[18px] text-primary-500">PEOPLE</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TeamMemberPopup({ member, open, onClose }) {
  const m = member || {};
  const links = CHANNELS.filter((c) => m.links?.[c.key]);

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
      <div className="fixed inset-0 flex items-start justify-center overflow-y-auto p-4 md:items-center">
        <DialogPanel className="relative w-full max-w-[920px] overflow-hidden rounded-xl bg-secondary-800 shadow-center md:flex md:h-[510px] md:items-center md:justify-end md:pr-11">
          {/* Illustration: own 400x480 stage on mobile (scaled), absolute left area on desktop */}
          <div className="relative mx-auto -mb-24 h-[480px] w-[400px] origin-top scale-[0.8] md:absolute md:left-0 md:top-0 md:mx-0 md:mb-0 md:h-full md:w-[480px] md:scale-100">
            <BadgeIllustration photo={m.photo} name={m.name} tag={m.tag} />
          </div>

          <div className="relative flex w-full flex-col gap-6 px-6 pb-8 md:w-[438px] md:px-0 md:pb-0">
            <div className="flex w-full flex-col gap-5">
              <p className="text-label font-medium text-primary-100">PEOPLE / INNOSOFT</p>
              <div className="flex w-full flex-col gap-2">
                <DialogTitle className="text-h5 font-bold text-white">{m.name}</DialogTitle>
                {m.position && <p className="text-body text-secondary-300">{m.position}</p>}
              </div>
              {m.bio && (
                <div className="max-h-[160px] min-h-[100px] w-full overflow-y-auto rounded-[6px] bg-primary-100 p-4">
                  <p className="whitespace-pre-line text-body text-secondary-800">{m.bio}</p>
                </div>
              )}
            </div>

            {(links.length > 0 || m.email) && (
              <div className="flex w-full flex-col gap-5">
                {links.length > 0 && (
                  <div className="flex w-full flex-col gap-3">
                    <p className="text-body font-medium text-white">ช่องทางติดต่อ</p>
                    <div className="flex max-w-[400px] flex-wrap gap-3">
                      {links.map((c) => (
                        <a
                          key={c.key}
                          href={withProtocol(m.links[c.key])}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-1 text-body font-medium text-[#1E1E1E] transition-colors hover:bg-primary-50"
                        >
                          <img src={c.icon} alt="" width={16} height={16} className="size-4" />
                          {c.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                {m.email && (
                  <a href={`mailto:${m.email}`} className="inline-flex items-center gap-2 self-start text-body text-white hover:text-primary-200">
                    <img src="/img/teams/envelope-orange.svg" alt="" width={16} height={16} className="size-4" />
                    <span className="break-all">{m.email}</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิด"
            className="absolute right-[30px] top-[30px] flex size-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          >
            <img src="/img/icons/close.svg" alt="" width={24} height={24} className="size-6" />
          </button>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
