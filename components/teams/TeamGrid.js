import { useRef, useState } from "react";
import Pagination from "@/components/common/Pagination";
import TeamCard from "./TeamCard";
import TeamMemberPopup from "./TeamMemberPopup";

export const PAGE_SIZE = 12;

// Figma placeholder card (21:3466) used when Strapi returns no members.
const PLACEHOLDER = {
  name: "ชื่อ นามสกุล",
  position: "ตำแหน่ง",
  tag: "แท็ก",
  email: "name@kmutt.ac.th",
  bio: "",
  photo: null,
  links: {},
};

/** Team cards grid (Figma 4:9118): 4 per row at 1440, 12 per page + Pagination 4:9131. */
export default function TeamGrid({ members = [] }) {
  const list = members.length
    ? members
    : Array.from({ length: PAGE_SIZE }, (_, i) => ({ ...PLACEHOLDER, id: `placeholder-${i}` }));
  const totalPages = Math.ceil(list.length / PAGE_SIZE);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const topRef = useRef(null);

  const visible = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changePage = (p) => {
    setPage(p);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={topRef} className="relative scroll-mt-24">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-10 md:px-page md:py-16">
        <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-10 xl:grid-cols-4">
          {visible.map((m) => (
            <TeamCard
              key={m.id}
              member={m}
              onOpen={(mem) => {
                setSelected(mem);
                setOpen(true);
              }}
            />
          ))}
        </div>
        <Pagination page={page} totalPages={totalPages} onChange={changePage} />
      </div>
      <TeamMemberPopup member={selected} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
