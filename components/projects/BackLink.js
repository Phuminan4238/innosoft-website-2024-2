import Link from "next/link";

/** "‹ All Projects" row (Figma 4:9371 / 4:10705). */
export default function BackLink() {
  return (
    <div className="flex min-h-10 items-center">
      <Link href="/project" className="inline-flex items-center gap-2 text-body font-medium text-neutral-1000 hover:text-primary-500">
        <img src="/img/projects/angle-small-left.svg" alt="" width={16} height={16} className="size-4" />
        All Projects
      </Link>
    </div>
  );
}
