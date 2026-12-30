import Link from "next/link";
import { FALLBACK_COVER } from "./projectData";

/**
 * Project card (Figma component 4:2804, instances 4:9031…4:9041).
 * 400x300 cover (radius 20, secondary-100 border) · H6 title + client logo · 3-line summary · "Read more →".
 */
export default function ProjectCard({ id, name, description, cover, clientLogo }) {
  const href = id != null ? `/project/${id}` : undefined;
  const Wrapper = href ? Link : "div";

  return (
    <Wrapper href={href} className="group flex w-full flex-col gap-5">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
        <img
          src={cover || FALLBACK_COVER}
          alt={name}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 rounded-xl border border-secondary-100" />
      </div>

      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full flex-col gap-3">
          <div className="flex min-h-[56px] w-full items-start gap-4">
            <h3 className="line-clamp-2 min-w-0 flex-1 text-h6 font-bold text-[#1e1e1e] transition-colors group-hover:text-primary-500">
              {name}
            </h3>
            {clientLogo && (
              <img src={clientLogo} alt="" className="h-8 w-auto max-w-[64px] shrink-0 object-contain" />
            )}
          </div>
          <p className="line-clamp-3 min-h-[66px] text-body-sm text-neutral-600">{description}</p>
        </div>

        <div className="flex min-h-10 items-center">
          <span className="inline-flex items-center gap-2 text-body font-medium text-neutral-1000">
            Read more
            <img
              src="/img/projects/arrow-small-right-dark.svg"
              alt=""
              width={16}
              height={16}
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Wrapper>
  );
}
