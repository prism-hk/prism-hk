"use client";

import { Fragment, type ReactNode } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import type { LegalSection } from "@/lib/legal/types";

// Set this to the publication date when the documents go live.
export const LEGAL_LAST_UPDATED = "8 December 2026";

const LINK_PATTERN = /(https:\/\/prism\.lgbt[^\s,;]*|support@prism\.lgbt)/g;
const linkClass = "text-[#7B68EE] hover:text-[#6B5CE7] font-medium break-words";

// Turn PRISM URLs and the support email inside clause text into links.
function linkify(text: string): ReactNode[] {
  return text.split(LINK_PATTERN).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (part.includes("@")) {
      return (
        <a key={i} href={`mailto:${part}`} className={linkClass}>
          {part}
        </a>
      );
    }
    const path = part.replace("https://prism.lgbt", "") || "/";
    return (
      <a key={i} href={path} className={linkClass}>
        {part}
      </a>
    );
  });
}

const ALPHA = "abcdefghijklmnopqrstuvwxyz";

export default function LegalDocument({ title, sections }: { title: string; sections: LegalSection[] }) {
  const { language } = useLanguage();

  const zhNotice =
    language === "zh-Hans"
      ? "本页目前只提供英文版本，中文版本将于稍后推出。如有疑问，请电邮 support@prism.lgbt。"
      : language === "zh"
        ? "本頁目前只提供英文版本，中文版本將於稍後推出。如有疑問，請電郵 support@prism.lgbt。"
        : null;

  return (
    <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <p className="text-[#6B6890] text-sm mb-8">Last updated on: {LEGAL_LAST_UPDATED}</p>

      {zhNotice && (
        <div className="mb-8 p-4 rounded-2xl bg-[#F3F0FF] border border-[#E8E6F0] text-sm text-[#1E1B3A]">
          {linkify(zhNotice)}
        </div>
      )}

      {/* Contents */}
      <nav aria-label="Contents" className="mb-12 p-5 rounded-2xl border border-[#E8E6F0]">
        <p className="text-xs uppercase tracking-wider text-[#6B6890] font-semibold mb-3">Contents</p>
        <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
          {sections.map((s, i) => (
            <li key={s.heading}>
              <a href={`#section-${i + 1}`} className="text-[#1E1B3A] hover:text-[#7B68EE] transition-colors">
                {i + 1}. {s.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {sections.map((section, si) => {
        let clauseNo = 0;
        return (
          <section key={section.heading} id={`section-${si + 1}`} className="scroll-mt-28 mb-10">
            <h2 className="text-xl font-bold text-[#1E1B3A] mb-4 pb-2 border-b border-[#E8E6F0]">
              {si + 1}. {section.heading}
            </h2>

            {section.blocks.map((block, bi) => {
              if (block.type === "table") {
                return (
                  <div key={bi} className="mb-5 overflow-x-auto rounded-xl border border-[#E8E6F0]">
                    <table className="w-full text-sm text-left align-top">
                      <thead className="bg-[#F5F4FA] text-[#1E1B3A]">
                        <tr>
                          {block.head.map((h) => (
                            <th key={h} scope="col" className="p-3 font-semibold min-w-[11rem]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="text-[#3D3A5C]">
                        {block.rows.map((row) => (
                          <tr key={row.purpose} className="border-t border-[#E8E6F0] align-top">
                            <td className="p-3">
                              <p className="font-semibold text-[#1E1B3A] mb-1">{row.purpose}</p>
                              <p>{row.detail}</p>
                            </td>
                            <td className="p-3">{row.basis}</td>
                            <td className="p-3">
                              <ul className="list-disc pl-4 space-y-1">
                                {row.info.map((info) => (
                                  <li key={info}>{info}</li>
                                ))}
                              </ul>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              const numbered = block.type === "clause";
              if (numbered) clauseNo += 1;
              const ref = `${si + 1}.${clauseNo}`;

              return (
                <div key={bi} id={numbered ? `clause-${ref}` : undefined} className="flex gap-3 mb-4 scroll-mt-28">
                  {numbered && <span className="shrink-0 w-9 text-[15px] font-medium text-[#6B6890]">{ref}</span>}
                  <div className="flex-1 text-[15px] leading-relaxed text-[#3D3A5C]">
                    <p>{linkify(block.text)}</p>
                    {block.items && (
                      <ul className={`mt-2 space-y-2 ${block.itemStyle === "bullet" ? "list-disc pl-5" : ""}`}>
                        {block.items.map((item, ii) => (
                          <li key={ii} className={block.itemStyle === "alpha" ? "flex gap-3" : ""}>
                            {block.itemStyle === "alpha" && <span className="shrink-0 text-[#6B6890]">({ALPHA[ii]})</span>}
                            <span>{linkify(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
