/**
 * Pagination (Figma 4:9131): « ‹ [1] 2 › »  — 40px squares, radius 10, active = secondary-200.
 * Controlled: <Pagination page={page} totalPages={n} onChange={setPage} />
 */
function PageBtn({ onClick, disabled, active, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`flex size-10 items-center justify-center rounded-[10px] text-body transition-colors disabled:opacity-40 ${
        active ? "bg-secondary-200 text-neutral-1000" : "text-secondary-600 hover:bg-secondary-100"
      }`}
    >
      {children}
    </button>
  );
}

export default function Pagination({ page, totalPages, onChange, className = "" }) {
  if (!totalPages || totalPages <= 1) return null;
  const go = (p) => onChange(Math.min(totalPages, Math.max(1, p)));

  // Window of up to 5 page numbers around the current page.
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => start + i);

  return (
    <nav className={`flex items-center justify-center gap-2.5 ${className}`} aria-label="Pagination">
      <PageBtn label="First page" onClick={() => go(1)} disabled={page === 1}>
        <img src="/img/icons/page-first.svg" alt="" width={16} height={16} />
      </PageBtn>
      <PageBtn label="Previous page" onClick={() => go(page - 1)} disabled={page === 1}>
        <img src="/img/icons/page-prev.svg" alt="" width={16} height={16} />
      </PageBtn>
      {pages.map((p) => (
        <PageBtn key={p} label={`Page ${p}`} active={p === page} onClick={() => go(p)}>
          {p}
        </PageBtn>
      ))}
      <PageBtn label="Next page" onClick={() => go(page + 1)} disabled={page === totalPages}>
        <img src="/img/icons/page-next.svg" alt="" width={16} height={16} />
      </PageBtn>
      <PageBtn label="Last page" onClick={() => go(totalPages)} disabled={page === totalPages}>
        <img src="/img/icons/page-last.svg" alt="" width={16} height={16} />
      </PageBtn>
    </nav>
  );
}
