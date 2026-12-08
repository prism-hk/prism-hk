"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/lib/LanguageContext";

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

// A link to a third-party site (e.g. a ticketing page) that first tells the
// user they are leaving PRISM, as recommended in the Terms of Service review.
export default function ExternalLinkNotice({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const continueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    continueRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const host = hostOf(href);
  const copy =
    language === "zh-Hans"
      ? {
          title: "你即将离开 PRISM 网站",
          body: `你将前往 ${host}，该网站由第三方营运。任何报名、购票、付款、取消或退款均由该第三方处理，并受其条款及私隐政策约束。PRISM 并非活动主办方。`,
          go: "继续前往",
          stay: "留在 PRISM",
        }
      : language === "zh"
        ? {
            title: "你即將離開 PRISM 網站",
            body: `你將前往 ${host}，該網站由第三方營運。任何報名、購票、付款、取消或退款均由該第三方處理，並受其條款及私隱政策約束。PRISM 並非活動主辦方。`,
            go: "繼續前往",
            stay: "留在 PRISM",
          }
        : {
            title: "You are about to leave the PRISM website",
            body: `You're heading to ${host}, which is run by a third party. Any registration, ticket purchase, payment, cancellation or refund is handled by them under their own terms and privacy policy. PRISM is not the organiser.`,
            go: "Continue",
            stay: "Stay on PRISM",
          };

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-notice-title"
            className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="exit-notice-title" className="text-lg font-bold text-[#1E1B3A] mb-2">
              {copy.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#3D3A5C] mb-5">{copy.body}</p>
            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-[#E8E6F0] text-sm font-semibold text-[#1E1B3A] hover:border-[#7B68EE] transition-colors"
              >
                {copy.stay}
              </button>
              <a
                ref={continueRef}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7B68EE] to-[#E879F9] text-white text-sm font-semibold text-center hover:shadow-md transition-[box-shadow]"
              >
                {copy.go} ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
