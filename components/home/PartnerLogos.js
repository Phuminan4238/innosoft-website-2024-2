/** Figma: Logo row (4:4717). Logos come from Strapi `clients`; the Figma CPE / KMUTT marks are the fallback. */
export const FALLBACK_PARTNERS = [
  { name: "CPE KMUTT", logo: "/img/home/logo-cpe.svg", width: 100, height: 69 },
  { name: "KMUTT", logo: "/img/home/logo-kmutt.svg", width: 73, height: 80 },
];

export default function PartnerLogos({ partners = [] }) {
  const list = partners.length ? partners : FALLBACK_PARTNERS;

  return (
    <div className="flex flex-wrap items-center justify-center gap-10 py-5">
      {list.map((p, i) =>
        p.width ? (
          // Figma fallback: exact frame sizes (KMUTT mark sits inside an 73x80 frame with padding)
          <div key={i} className="flex shrink-0 items-center justify-center" style={{ width: p.width, height: p.height }}>
            <img
              src={p.logo}
              alt={p.name}
              className={p.name === "KMUTT" ? "h-[61.4px] w-[53px]" : "h-full w-full"}
            />
          </div>
        ) : (
          <img
            key={i}
            src={p.logo}
            alt={p.name || ""}
            loading="lazy"
            className="h-auto max-h-20 w-auto max-w-[120px] shrink-0 object-contain"
          />
        )
      )}
    </div>
  );
}
