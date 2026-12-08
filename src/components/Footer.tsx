"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { t } from "@/lib/i18n";

const linkColumns = [
  { href: "/directory", key: "directory" as const },
  { href: "/health", key: "health" as const },
  { href: "/events", key: "events" as const },
  { href: "/board", key: "board" as const },
  { href: "/learn", key: "learn" as const },
  { href: "/get-involved", key: "getInvolved" as const },
  { href: "/contact", key: "contact" as const },
];

const socials = [
  {
    href: "https://www.instagram.com/prism.lgbt.hk",
    label: "Instagram",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    href: "https://www.facebook.com/prism.lgbt.hk",
    label: "Facebook",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/company/prism-lgbt/",
    label: "LinkedIn",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { language } = useLanguage();
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "loading" | "success" | "duplicate" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = (new FormData(e.currentTarget).get("email") as string || "").trim();
    if (!email) return;
    setSubscribeStatus("loading");
    try {
      const res = await fetch("/api/newsletter-subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Subscribe failed");
      setSubscribeStatus(data.alreadySubscribed ? "duplicate" : "success");
      if (!data.alreadySubscribed) (e.target as HTMLFormElement).reset();
    } catch {
      setSubscribeStatus("error");
    }
  }

  return (
    <footer
      className="border-t border-[#E8E6F0] mt-16"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Top: Logo + tagline + socials */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6 mb-8">
          <div>
            <Link href="/">
              <span className="text-2xl bg-gradient-to-r from-[#5EEDB8] via-[#F5C55A] to-[#EC4899] bg-clip-text text-transparent" style={{ fontFamily: "'This Appeal', sans-serif", letterSpacing: "0.25em" }}>
                PRISM
              </span>
            </Link>
            <p className="mt-2 text-sm text-[#6B6890]">
              {t("footerTagline", language)}
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-[#6B6890] hover:text-[#7B68EE] transition-colors"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mb-10 p-5 rounded-2xl bg-gradient-to-r from-[#F3F0FF] to-[#FCE4EC] border border-[#E8E6F0]">
          <p className="text-sm font-semibold text-[#1E1B3A] mb-1">
            {language === "zh-Hans" ? "订阅我们的每月通讯" : language === "zh" ? "訂閱我們的每月通訊" : "Subscribe to our monthly newsletter"}
          </p>
          <p className="text-xs text-[#6B6890] mb-3">
            {language === "zh-Hans" ? "每月获取最新活动和故事，绝对不想错过！" : language === "zh" ? "每月獲取最新活動和故事，絕對不想錯過！" : "Subscribe to our monthly newsletter for events and stories you don't want to miss!"}
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              name="email"
              required
              disabled={subscribeStatus === "loading"}
              placeholder={language === "zh-Hans" ? "输入电邮地址" : language === "zh" ? "輸入電郵地址" : "Enter your email"}
              className="flex-1 px-3 py-2 text-sm rounded-full border border-[#E8E6F0] bg-white focus:outline-none focus:border-[#7B68EE] focus:ring-2 focus:ring-[#7B68EE]/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={subscribeStatus === "loading"}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#7B68EE] to-[#E879F9] text-white text-sm font-semibold hover:shadow-md transition-[box-shadow] disabled:opacity-60"
            >
              {subscribeStatus === "loading"
                ? (language === "zh-Hans" ? "提交中..." : language === "zh" ? "提交中..." : "Sending...")
                : (language === "zh-Hans" ? "订阅" : language === "zh" ? "訂閱" : "Subscribe")}
            </button>
          </form>
          <p className="text-[11px] leading-snug text-[#6B6890] mt-2">
            {language === "zh-Hans"
              ? "订阅即表示你同意 PRISM 使用你的电邮地址发送有关活动、社区资源及 PRISM 消息的通讯。你可随时免费取消订阅。详情请参阅"
              : language === "zh"
                ? "訂閱即表示你同意 PRISM 使用你的電郵地址發送有關活動、社區資源及 PRISM 消息的通訊。你可隨時免費取消訂閱。詳情請參閱"
                : "By subscribing, you agree that PRISM may use your email address to send newsletters about events, community resources and PRISM. You can unsubscribe at any time, free of charge. See our "}
            <Link href="/privacy" className="underline hover:text-[#7B68EE]">
              {language === "zh-Hans" ? "私隐政策" : language === "zh" ? "私隱政策" : "Privacy Policy"}
            </Link>
            {language === "en" || language === "both" ? "." : "。"}
          </p>
          {subscribeStatus === "success" && (
            <p className="text-xs text-[#059669] mt-2">
              {language === "zh-Hans" ? "订阅成功！感谢你加入 PRISM 通讯 🫶" : language === "zh" ? "訂閱成功！感謝你加入 PRISM 通訊 🫶" : "Subscribed! Thanks for joining PRISM 🫶"}
            </p>
          )}
          {subscribeStatus === "duplicate" && (
            <p className="text-xs text-[#6B6890] mt-2">
              {language === "zh-Hans" ? "你已订阅过了，谢谢！" : language === "zh" ? "你已訂閱過了，謝謝！" : "You're already subscribed. Thanks!"}
            </p>
          )}
          {subscribeStatus === "error" && (
            <p className="text-xs text-[#DC2626] mt-2">
              {language === "zh-Hans" ? "提交失败，请稍后再试" : language === "zh" ? "提交失敗，請稍後再試" : "Couldn't subscribe. Please try again."}
            </p>
          )}
        </div>

        {/* Middle: Link columns */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
          {linkColumns.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#1E1B3A] hover:text-[#7B68EE] transition-colors"
            >
              <span className="block">{t(link.key, language)}</span>
            </Link>
          ))}
        </div>

        {/* Bottom: tagline + copyright */}
        <div className="pt-6 border-t border-[#E8E6F0] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#6B6890]">
            {t("footerWavelength", language)}
          </p>
          <div className="flex items-center gap-4 text-xs text-[#6B6890]">
            <Link href="/privacy" className="hover:text-[#7B68EE] transition-colors">
              {language === "zh-Hans" ? "私隐政策" : language === "zh" ? "私隱政策" : "Privacy"}
            </Link>
            <Link href="/terms" className="hover:text-[#7B68EE] transition-colors">
              {language === "zh-Hans" ? "服务条款" : language === "zh" ? "服務條款" : "Terms"}
            </Link>
            <span>&copy; {new Date().getFullYear()} PRISM HK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
