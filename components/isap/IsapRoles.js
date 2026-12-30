import { useState } from "react";
import Btn from "@/components/common/Btn";

/**
 * S5 · สายงานที่เปิดรับ (Figma 4:6381) with the interactive "Role picker" (component 4:2302/4:2572):
 * Default = all cards white; selecting a card turns it dark ("กำลังดู") and opens its "Role detail".
 */

const D = "/img/isap";
export const DOT_GRID_STYLE = {
  backgroundImage: "radial-gradient(circle, rgba(195,199,209,0.7) 1.75px, transparent 2px)",
  backgroundSize: "32px 32px",
  backgroundPosition: "2px 17px",
};
export const DOT_FADE_STYLE = {
  backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0) 25.522%, rgba(255,255,255,0) 100%)",
};

function RoleCard({ index, role, active, onSelect, controls }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={active}
      aria-controls={controls}
      className={`relative flex w-[240px] shrink-0 snap-start flex-col items-start gap-8 rounded-[24px] p-6 text-left transition-colors lg:w-auto lg:flex-1 ${
        active
          ? "bg-secondary-900"
          : "border-[1.5px] border-secondary-100 bg-white hover:border-primary-200"
      }`}
    >
      <span className={`text-h4 font-bold ${active ? "text-primary-500" : "text-secondary-400"}`}>{num}</span>
      <span className="flex w-full flex-col gap-1">
        <span className={`text-h6 font-bold ${active ? "text-white" : "text-primary-500"}`}>{role.title}</span>
        {role.subtitle && (
          <span className={`text-body-sm ${active ? "text-secondary-300" : "text-[#6B7080]"}`}>{role.subtitle}</span>
        )}
      </span>
      <span className="mt-auto flex items-center gap-1">
        <span className={`text-label font-medium ${active ? "text-primary-500" : "text-secondary-800"}`}>
          {active ? "กำลังดู" : "ดูรายละเอียด"}
        </span>
        <img
          src={active ? `${D}/arrow-small-down-orange.svg` : `${D}/arrow-small-right-dark-18.svg`}
          alt=""
          width="18"
          height="18"
          className="size-[18px]"
        />
      </span>
      {active && <img src={`${D}/active-dot.svg`} alt="" width="10" height="10" className="absolute right-[30px] top-[30px] size-[10px]" />}
    </button>
  );
}

function RoleDetail({ id, index, role, onApply }) {
  return (
    <div
      id={id}
      className="relative flex flex-col gap-10 overflow-hidden rounded-[32px] bg-primary-50 p-6 md:p-10 lg:flex-row lg:gap-[72px] lg:p-16"
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute left-[calc(100%-240px)] top-[360px] hidden whitespace-nowrap text-[200px] font-bold leading-[64px] text-primary-100 opacity-90 lg:block"
      >
        {String(index + 1).padStart(2, "0")}
      </p>

      <div className="relative flex w-full shrink-0 flex-col gap-6 lg:w-[380px]">
        <div className="flex flex-col gap-2">
          <h3 className="text-h4 font-bold text-secondary-900">{role.title}</h3>
          {role.description && <p className="text-body text-neutral-600">{role.description}</p>}
        </div>
        <dl className="flex flex-col text-[14px]">
          {[
            ["จำนวนที่เปิดรับ", role.slots],
            ["รูปแบบการทำงาน", role.mode],
            ["ระยะเวลา", role.duration],
          ].filter(([, value]) => value).map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 border-t border-primary-200 py-[14px]">
              <dt className="leading-[22px] text-neutral-500">{label}</dt>
              <dd className="text-right font-medium leading-5 text-secondary-900">{value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <Btn onClick={onApply} size="lg" arrow>
            สมัครตำแหน่งนี้
          </Btn>
        </div>
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col gap-9">
        {role.tasks?.length > 0 && (
          <div className="flex flex-col gap-4">
            <p className="text-body font-medium text-primary-600">งานที่จะได้ทำ</p>
            <ul className="flex flex-col gap-4">
              {role.tasks.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <img src={`${D}/check-circle.svg`} alt="" width="20" height="20" className="size-5 shrink-0" />
                  <span className="text-[18px] font-medium leading-6 text-secondary-900">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {role.skills?.length > 0 && (
          <div className="flex flex-col gap-4">
            <p className="text-body font-medium text-primary-600">ทักษะที่ต้องมี</p>
            <ul className="flex flex-wrap gap-[10px]">
              {role.skills.map((s) => (
                <li key={s} className="rounded-full border border-primary-200 bg-white px-4 py-2 text-body font-medium text-secondary-800">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {role.niceToHave?.length > 0 && (
          <div className="flex flex-col gap-4">
            <p className="text-body font-medium text-primary-600">ถ้ามีจะดีมาก (ไม่บังคับ)</p>
            <ul className="flex flex-wrap gap-[10px]">
              {role.niceToHave.map((s) => (
                <li key={s} className="rounded-full border border-dashed border-secondary-300 px-4 py-2 text-body text-neutral-500">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default function IsapRoles({ roles, onApply }) {
  const [selected, setSelected] = useState(null);
  const active = selected != null ? roles[selected] : null;

  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={DOT_GRID_STYLE} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={DOT_FADE_STYLE} />
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-16 md:px-page">
        <h2 className="text-[28px] font-bold leading-[42px] text-neutral-1000 md:text-h3">สายงานที่เปิดรับ</h2>
        <div className="flex flex-col gap-6">
          <div className="no-scrollbar -mx-4 flex snap-x gap-5 overflow-x-auto px-4 md:-mx-page md:px-page lg:mx-0 lg:overflow-visible lg:px-0">
            {roles.map((role, i) => (
              <RoleCard
                key={`${role.title}-${i}`}
                index={i}
                role={role}
                active={selected === i}
                controls="isap-role-detail"
                onSelect={() => setSelected((cur) => (cur === i ? null : i))}
              />
            ))}
          </div>
          {active && <RoleDetail id="isap-role-detail" index={selected} role={active} onApply={onApply} />}
        </div>
      </div>
    </section>
  );
}
