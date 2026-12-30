/**
 * Team card (Figma "Team card" 21:3434 / empty variant 21:3466).
 * Photo (362:300, radius 20) → name / position → tag chip → divider + email.
 * Missing photo renders the neutral grey block of the Figma empty cards.
 */
export function TagChip({ label }) {
  if (!label) return null;
  return (
    <span className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-50 px-3 py-1">
      <img src="/img/teams/tag-dot.svg" alt="" width={6} height={6} className="size-1.5" />
      <span className="whitespace-nowrap text-label font-medium text-primary-500">{label}</span>
    </span>
  );
}

export default function TeamCard({ member, onOpen }) {
  const { name, position, tag, email, photo } = member;
  return (
    <button
      type="button"
      onClick={() => onOpen?.(member)}
      className="group flex w-full flex-col gap-4 rounded-[32px] p-5 text-left transition-shadow hover:shadow-center focus-visible:shadow-center focus-visible:outline-none"
      aria-label={`ดูข้อมูลของ ${name}`}
    >
      <div className="relative aspect-[362/300] w-full overflow-hidden rounded-[20px] bg-[#F5F5F5]">
        {photo && (
          <img
            src={photo}
            alt={name}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full flex-col gap-2 break-words">
          <p className="text-h6 font-bold text-neutral-1000">{name}</p>
          {position && <p className="text-body-sm text-[#6B7080]">{position}</p>}
        </div>
        {tag && (
          <div className="flex w-full">
            <TagChip label={tag} />
          </div>
        )}
      </div>

      {email && (
        <div className="flex w-full items-center gap-2 border-t border-neutral-300 pt-2">
          <img src="/img/teams/envelope.svg" alt="" width={16} height={16} className="size-4 shrink-0" />
          <span className="truncate text-body-sm text-[#6B7080]">{email}</span>
        </div>
      )}
    </button>
  );
}
