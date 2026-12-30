import { PROJECT_CATEGORIES } from "./projectData";

/**
 * Filter chips (Figma component 4:2731) + search input (4:2766) — Frame 197 (4:9027).
 */
export default function ProjectFilters({ category, onCategory, query, onQuery }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="Project categories">
        {PROJECT_CATEGORIES.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCategory(c)}
              className={`shrink-0 whitespace-nowrap rounded-full border-[1.5px] px-5 py-3 text-body font-medium transition-colors ${
                active
                  ? "border-primary-500 bg-primary-500 text-white"
                  : "border-secondary-200 bg-white text-neutral-1000 hover:border-primary-300"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <label className="flex h-12 w-full min-w-[200px] shrink-0 items-center gap-3 rounded-full border border-neutral-300 bg-white px-4 py-2 focus-within:border-primary-500 lg:w-[360px]">
        <img src="/img/projects/search.svg" alt="" width={20} height={20} className="size-5 shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search"
          aria-label="Search projects"
          className="min-w-0 flex-1 border-0 bg-transparent p-0 text-body-sm text-neutral-1000 placeholder:text-neutral-500 focus:outline-none focus:ring-0"
        />
      </label>
    </div>
  );
}
