import Btn from "@/components/common/Btn";
import BackLink from "./BackLink";
import MarkdownLite from "./MarkdownLite";
import { formatRange, formatThaiDate, list } from "./projectData";

/** Simple bordered table (Figma "Table" 4:10718 / 4:10736): equal columns, 16px gutter, 10px row padding. */
function DocTable({ title, headers, rows }) {
  if (!rows.length) return null;
  return (
    <div className="flex w-full flex-col gap-3">
      <h2 className="text-h6 font-bold">{title}</h2>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[560px] table-fixed border-collapse text-left text-body">
          <thead>
            <tr className="border-b border-neutral-300">
              {headers.map((h, i) => (
                <th key={h} scope="col" className={`py-2.5 align-top font-medium ${i < headers.length - 1 ? "pr-4" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, r) => (
              <tr key={r} className="border-b border-neutral-300">
                {cells.map((c, i) => (
                  <td key={i} className={`break-words py-2.5 align-top font-normal ${i < cells.length - 1 ? "pr-4" : ""}`}>
                    {c === "" || c == null ? "–" : c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Project detail — Inno internal view (Figma 4:10702, content frame 4:10704). */
export default function ProjectInternalView({ project }) {
  const {
    name,
    status,
    owner,
    start_date,
    end_date,
    demo_url,
    repo_url,
    timeline,
    time_spent,
    notes_title,
    notes,
  } = project;

  const meta = [
    status && `สถานะ: ${status}`,
    owner && `ผู้ดูแล: ${owner}`,
    (start_date || end_date) && `ช่วงเวลา: ${formatRange(start_date, end_date)}`,
  ].filter(Boolean);

  const timelineRows = list(timeline).map((t) => [
    t?.phase || "",
    formatThaiDate(t?.start_date),
    formatThaiDate(t?.end_date),
    t?.result || "",
  ]);
  const timeRows = list(time_spent).map((t) => [t?.person || "", t?.role || "", t?.hours ?? ""]);
  const hasNotes = Boolean(notes && String(notes).trim());

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 pb-20 pt-10 md:px-page md:pt-16">
        <BackLink />

        <div className="flex w-full flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 flex-col gap-3 text-neutral-1000">
            <h1 className="text-h5 font-bold">{name}</h1>
            {meta.length > 0 && <p className="whitespace-pre-wrap text-body">{meta.join("  ·  ")}</p>}
          </div>
          {(demo_url || repo_url) && (
            <div className="flex shrink-0 flex-wrap gap-3">
              {demo_url && (
                <Btn href={demo_url} external variant="primary" size="none" arrow className="h-[52px] px-5 text-h6 font-semibold">
                  Open Demo
                </Btn>
              )}
              {repo_url && (
                <Btn href={repo_url} external variant="dark" size="none" className="h-[52px] px-5 text-h6 font-semibold">
                  Repo
                </Btn>
              )}
            </div>
          )}
        </div>

        <div className="h-px w-full bg-neutral-300" />

        <div className="flex w-full flex-col gap-8 text-neutral-1000">
          <DocTable title="Timeline" headers={["ช่วง", "เริ่ม", "จบ", "ผลลัพธ์"]} rows={timelineRows} />
          <DocTable title="เวลาที่ใช้" headers={["คน", "บทบาท", "ชั่วโมง"]} rows={timeRows} />
          {hasNotes && (
            <div className="flex w-full flex-col gap-3">
              <h2 className="text-h6 font-bold">{notes_title || "บันทึก"}</h2>
              <MarkdownLite text={notes} className="text-body" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
