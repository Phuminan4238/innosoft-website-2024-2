/**
 * Centered page header with warm glows + dot grids
 * (Figma: Teams "Frame 18" 4:9115 / Projects header; glows 4:9047, 4:9048; dot grids 4:9049, 4:9082).
 */
export default function PageHeader({ title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]" aria-hidden="true">
        <img src="/img/deco/header-glow-l.svg" alt="" className="absolute left-[-400px] top-[-410px] h-[760px] w-[940px] max-w-none" />
        <img src="/img/deco/header-glow-r.svg" alt="" className="absolute left-[960px] top-[-350px] h-[700px] w-[840px] max-w-none" />
        <img src="/img/deco/dot-grid.svg" alt="" className="absolute left-[190px] top-[70px] hidden h-[58px] w-[130px] md:block" />
        <img src="/img/deco/dot-grid.svg" alt="" className="absolute left-[1120px] top-[120px] hidden h-[58px] w-[130px] md:block" />
      </div>
      <div className="relative flex flex-col items-center justify-center gap-[14px] px-4 py-10 text-center md:px-page">
        <h1 className="text-h3 font-bold text-secondary-900">{title}</h1>
        {subtitle && <p className="text-body text-secondary-600">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
