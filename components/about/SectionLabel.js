/** "—— VISION" / "—— MISSION" eyebrow (Figma 4:6254 / 4:6303). */
export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2">
      <img src="/img/about/label-line.svg" alt="" width="30" height="1" className="h-px w-[30px]" aria-hidden="true" />
      <span className="text-[18px] font-medium leading-6 text-secondary-700">{children}</span>
    </div>
  );
}
