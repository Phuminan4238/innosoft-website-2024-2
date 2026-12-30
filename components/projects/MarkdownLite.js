import React from "react";

/**
 * Tiny, dependency-free markdown renderer for Strapi text fields (content / notes).
 * Supports: blank-line separated paragraphs, single newlines as <br>, "#".."###" headings,
 * "- " / "* " bullet lists, "1. " ordered lists, **bold**, *italic*, `code`, [text](url).
 * Builds React nodes only (no dangerouslySetInnerHTML).
 */
const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*)/g;

function inline(text, keyPrefix) {
  const parts = String(text).split(INLINE).filter((p) => p !== "");
  return parts.map((p, i) => {
    const key = `${keyPrefix}-${i}`;
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4) return <strong key={key}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("`") && p.endsWith("`") && p.length > 2)
      return (
        <code key={key} className="rounded bg-secondary-100 px-1 text-[0.9em]">
          {p.slice(1, -1)}
        </code>
      );
    const link = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const safe = /^(https?:|mailto:|\/)/.test(link[2]) ? link[2] : undefined;
      return (
        <a key={key} href={safe} target={safe?.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-primary-500 underline">
          {link[1]}
        </a>
      );
    }
    if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={key}>{p.slice(1, -1)}</em>;
    return <React.Fragment key={key}>{p}</React.Fragment>;
  });
}

function withBreaks(lines, keyPrefix) {
  return lines.map((line, i) => (
    <React.Fragment key={`${keyPrefix}-l${i}`}>
      {i > 0 && <br />}
      {inline(line, `${keyPrefix}-l${i}`)}
    </React.Fragment>
  ));
}

export default function MarkdownLite({ text, className = "" }) {
  if (!text || !String(text).trim()) return null;
  const blocks = String(text).replace(/\r\n?/g, "\n").trim().split(/\n\s*\n/);

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {blocks.map((block, bi) => {
        const lines = block.split("\n");
        const key = `b${bi}`;
        const heading = lines.length === 1 && lines[0].match(/^(#{1,3})\s+(.*)$/);
        if (heading) {
          const sizes = { 1: "text-h5", 2: "text-h6", 3: "text-body" };
          return (
            <p key={key} className={`${sizes[heading[1].length]} font-bold`}>
              {inline(heading[2], key)}
            </p>
          );
        }
        if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
          return (
            <ul key={key} className="list-disc pl-6">
              {lines.map((l, i) => (
                <li key={i}>{inline(l.replace(/^\s*[-*]\s+/, ""), `${key}-${i}`)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
          return (
            <ol key={key} className="list-decimal pl-6">
              {lines.map((l, i) => (
                <li key={i}>{inline(l.replace(/^\s*\d+[.)]\s+/, ""), `${key}-${i}`)}</li>
              ))}
            </ol>
          );
        }
        return <p key={key}>{withBreaks(lines, key)}</p>;
      })}
    </div>
  );
}
