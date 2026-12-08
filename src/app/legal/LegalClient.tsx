"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";

const LAST_UPDATED = "8 December 2026";
const EMAIL = "support@prism.lgbt";

// A block is either a paragraph (string) or a bulleted list (string[]).
type Block = string | string[];
type Section = { id: string; title: string; blocks: Block[] };

const PRIVACY: Section[] = [
  {
    id: "privacy-who-we-are",
    title: "1. Who we are",
    blocks: [
      "PRISM (prism.lgbt) is a volunteer-run, non-profit online directory and events calendar for the LGBTQ+ community in Hong Kong. PRISM is a community initiative and is not currently a registered charity or incorporated company. In this policy, \"PRISM\", \"we\" and \"us\" mean the PRISM project and the volunteers who run it.",
      "We handle personal data in line with the Personal Data (Privacy) Ordinance (Cap. 486) of Hong Kong (PDPO) and its Data Protection Principles.",
    ],
  },
  {
    id: "privacy-approach",
    title: "2. Our approach",
    blocks: [
      "You can use the whole site without an account and without telling us who you are. Visiting an LGBTQ+ resource can itself be sensitive, so we collect as little as we can. We do not sell personal data and we do not use advertising trackers.",
    ],
  },
  {
    id: "privacy-what-we-collect",
    title: "3. What we collect",
    blocks: [
      [
        "When you browse: our hosting provider, Vercel, processes standard technical data (such as your IP address, browser type and the pages requested) to deliver the site and keep it secure. We use Vercel Web Analytics to count page views. It does not use cookies and gives us aggregated figures, not profiles of individual visitors.",
        "Preferences on your device: your language, text size and dark mode settings are saved in your browser's local storage. They stay on your device and are not sent to us. You can clear them in your browser settings.",
        "Newsletter: if you subscribe, we collect your email address, the date you signed up and where on the site you signed up.",
        "Forms: if you submit an organisation, event, article, Community Board post or feedback, we collect what you enter. This usually includes contact details for you or your organisation and the details you want published.",
        "Email: if you email us, we receive your email address and your message.",
      ],
      "We do not ask about your sexual orientation, gender identity or health. Please leave this information out of forms and emails unless your enquiry needs it.",
    ],
  },
  {
    id: "privacy-how-we-use",
    title: "4. How we use it",
    blocks: [
      [
        "to run, maintain and secure the site;",
        "to review, check and publish the listings, events and Community Board posts you submit;",
        "to send the newsletter you signed up for;",
        "to reply to your enquiries and feedback; and",
        "to understand, in aggregate, which parts of the site people find useful.",
      ],
      "We will not use your personal data for any other purpose without your consent, unless the law requires it.",
    ],
  },
  {
    id: "privacy-published",
    title: "5. What gets published",
    blocks: [
      "Anything you submit for a directory listing, event or Community Board post, including contact details you provide for that purpose, may be published on prism.lgbt and seen by anyone. Only submit contact details you are comfortable making public. We may edit submissions for clarity, length or accuracy before publishing them.",
      "Some event details are collected automatically from public ticketing and event pages and shown on our events calendar with a link to the original source. If you run an organisation or event and want something corrected or removed, contact us and we will act on it promptly.",
    ],
  },
  {
    id: "privacy-providers",
    title: "6. Service providers and overseas storage",
    blocks: [
      "We use the following services to run PRISM. They process data on our behalf, only for the purposes in this policy:",
      [
        "Vercel: website hosting and web analytics",
        "Supabase: database for directory and event content",
        "Google: Google Sheets and Google Forms (submissions and the subscriber list) and Google Fonts (website fonts)",
        "Tally: submission forms",
        "Make.com: moving form submissions and event information between our systems",
        "Brevo: sending the newsletter",
        "Spacemail: our email",
      ],
      "Some of these providers store data outside Hong Kong, including in the United States and the European Union. Each has its own privacy policy. Loading the site also asks Google Fonts for our typefaces, so Google receives your IP address when you visit.",
    ],
  },
  {
    id: "privacy-sharing",
    title: "7. Sharing",
    blocks: [
      "We do not sell, rent or trade personal data. We share it only with the providers listed above, when the law requires us to, or when it is necessary to protect someone's safety.",
    ],
  },
  {
    id: "privacy-retention",
    title: "8. How long we keep it",
    blocks: [
      [
        "Newsletter details: until you unsubscribe or ask us to delete them.",
        "Form submissions: while the related listing, event or post is active, and for a reasonable period afterwards for our records.",
        "Emails: as long as we need to deal with your enquiry.",
      ],
      "When we no longer need personal data, we delete it or remove anything that identifies you.",
    ],
  },
  {
    id: "privacy-security",
    title: "9. Security",
    blocks: [
      "Access to our systems is limited to the volunteers who need it, and we use the security features our providers offer. No online service is completely secure, so we cannot guarantee the security of information sent to us.",
    ],
  },
  {
    id: "privacy-rights",
    title: "10. Your rights",
    blocks: [
      `Under the PDPO you can ask whether we hold personal data about you, ask for a copy, and ask us to correct it. You can also ask us to delete it, or stop emailing you, at any time. Email ${EMAIL} and we will respond within 40 days. Every newsletter also includes an unsubscribe link.`,
    ],
  },
  {
    id: "privacy-age",
    title: "11. Age",
    blocks: [
      "Our forms and newsletter are intended for people aged 18 and over. If you believe someone under 18 has given us personal data, contact us and we will delete it.",
    ],
  },
  {
    id: "privacy-changes",
    title: "12. Changes to this policy",
    blocks: [
      "We may update this policy as PRISM grows. The date at the top of this page shows when it last changed. If we make a significant change, we will say so on the site or in the newsletter.",
    ],
  },
];

const TERMS: Section[] = [
  {
    id: "terms-acceptance",
    title: "1. Using PRISM",
    blocks: [
      "By using prism.lgbt you agree to these terms. If you do not agree, please do not use the site.",
    ],
  },
  {
    id: "terms-what-prism-is",
    title: "2. What PRISM is",
    blocks: [
      "PRISM is an information directory and events calendar. We do not provide medical, legal, mental health or emergency services, and we are not responsible for the services, events or conduct of the organisations we list.",
    ],
  },
  {
    id: "terms-emergencies",
    title: "3. Emergencies",
    blocks: [
      "If you or someone else is in immediate danger, call 999. For crisis support, contact one of the services on our Emergency Services page. PRISM does not monitor submissions or emails in real time and cannot respond to emergencies.",
    ],
  },
  {
    id: "terms-listings",
    title: "4. Listings and events",
    blocks: [
      "Directory and event information comes from submissions, public sources and the organisations themselves. We work to keep it accurate, but details change and we cannot guarantee that anything on the site is complete, current or correct. Please confirm details with the organisation before relying on them, especially for health services and events.",
      "Including an organisation or event is not an endorsement or recommendation. Where a listing is marked \"Verified\", we have taken steps to confirm its basic details. This is not a guarantee of the organisation's services.",
    ],
  },
  {
    id: "terms-board",
    title: "5. Community Board",
    blocks: [
      "The Community Board helps groups find and offer spaces, speakers, volunteers, sponsorship and participants. PRISM is not a party to any arrangement made through the Board. You are responsible for checking who you are dealing with and agreeing terms directly with them. We may decline, edit or remove posts at our discretion.",
    ],
  },
  {
    id: "terms-submissions",
    title: "6. Your submissions",
    blocks: [
      "When you submit content, you confirm that it is accurate, that you have the right to share it, and that publishing it will not breach anyone's rights or any law.",
      "You keep ownership of your content. You give PRISM a free, non-exclusive, worldwide licence to publish, edit, translate and display it on prism.lgbt, our social media channels and our newsletter, for the purpose of running PRISM. We may decline or remove any submission.",
    ],
  },
  {
    id: "terms-acceptable-use",
    title: "7. Acceptable use",
    blocks: [
      "You must not:",
      [
        "submit false, misleading, hateful, harassing or discriminatory content;",
        "use the site to out, threaten, harass or harm anyone;",
        "copy the directory in bulk for commercial use;",
        "try to disrupt the site or gain unauthorised access to it or our systems; or",
        "use the site in breach of any law.",
      ],
    ],
  },
  {
    id: "terms-links",
    title: "8. External links",
    blocks: [
      "We link to external websites, ticketing pages and forms. We are not responsible for their content, availability or privacy practices, and their own terms apply.",
    ],
  },
  {
    id: "terms-ip",
    title: "9. Intellectual property",
    blocks: [
      "The PRISM name, logo, design and original content belong to PRISM. Organisation names, logos and images belong to their owners and are shown to identify them. If you believe something on PRISM infringes your rights, contact us and we will review it promptly.",
    ],
  },
  {
    id: "terms-liability",
    title: "10. Disclaimer and liability",
    blocks: [
      "The site is provided \"as is\" and \"as available\". To the extent the law allows, PRISM and its volunteers are not liable for any loss or damage arising from your use of the site, your reliance on information on it, or your dealings with any organisation, event or Community Board user. Nothing in these terms excludes liability that cannot lawfully be excluded.",
    ],
  },
  {
    id: "terms-changes",
    title: "11. Changes",
    blocks: [
      "We may change the site or these terms at any time. The date at the top of this page shows when the terms last changed. Continuing to use the site after a change means you accept the updated terms.",
    ],
  },
  {
    id: "terms-law",
    title: "12. Governing law",
    blocks: [
      "These terms are governed by the laws of the Hong Kong Special Administrative Region, and the courts of Hong Kong have jurisdiction over any dispute about them.",
    ],
  },
];

// Turn the contact email inside a string into a mailto link.
function withEmailLink(text: string) {
  const parts = text.split(EMAIL);
  return parts.flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <a key={i} href={`mailto:${EMAIL}`} className="text-[#7B68EE] hover:text-[#6B5CE7] font-medium">
            {EMAIL}
          </a>,
          part,
        ]
  );
}

function SectionList({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-28 mb-8">
          <h3 className="font-semibold text-lg text-[#1E1B3A] mb-3">{s.title}</h3>
          {s.blocks.map((b, i) =>
            typeof b === "string" ? (
              <p key={i} className="text-[15px] leading-relaxed text-[#3D3A5C] mb-3">
                {withEmailLink(b)}
              </p>
            ) : (
              <ul key={i} className="list-disc pl-5 space-y-2 mb-3 text-[15px] leading-relaxed text-[#3D3A5C]">
                {b.map((item, j) => (
                  <li key={j}>{withEmailLink(item)}</li>
                ))}
              </ul>
            )
          )}
        </section>
      ))}
    </>
  );
}

export default function LegalClient() {
  const { language } = useLanguage();

  const zhNotice =
    language === "zh-Hans"
      ? "本页目前只提供英文版本，中文版本将于稍后推出。如有疑问，请电邮 support@prism.lgbt。"
      : language === "zh"
        ? "本頁目前只提供英文版本，中文版本將於稍後推出。如有疑問，請電郵 support@prism.lgbt。"
        : null;

  return (
    <div className="max-w-3xl mx-auto px-6 pt-32 pb-20">
      <h1 className="text-3xl font-bold mb-2">
        {language === "zh-Hans" ? "私隐政策及服务条款" : language === "zh" ? "私隱政策及服務條款" : "Privacy Policy & Terms of Service"}
      </h1>
      <p className="text-[#6B6890] text-sm mb-6">Last updated: {LAST_UPDATED}</p>

      {zhNotice && (
        <div className="mb-8 p-4 rounded-2xl bg-[#F3F0FF] border border-[#E8E6F0] text-sm text-[#1E1B3A]">
          {withEmailLink(zhNotice)}
        </div>
      )}

      <p className="text-[15px] leading-relaxed text-[#3D3A5C] mb-6">
        This page explains how PRISM handles personal data and the terms that apply when you use prism.lgbt. Questions?
        Email{" "}
        <a href={`mailto:${EMAIL}`} className="text-[#7B68EE] hover:text-[#6B5CE7] font-medium">
          {EMAIL}
        </a>
        .
      </p>

      {/* Jump links */}
      <nav aria-label="On this page" className="flex flex-wrap gap-2 mb-12">
        <a
          href="#privacy"
          className="px-4 py-2 rounded-full border border-[#E8E6F0] text-sm font-medium text-[#1E1B3A] hover:border-[#7B68EE] hover:text-[#7B68EE] transition-colors"
        >
          Privacy Policy
        </a>
        <a
          href="#terms"
          className="px-4 py-2 rounded-full border border-[#E8E6F0] text-sm font-medium text-[#1E1B3A] hover:border-[#7B68EE] hover:text-[#7B68EE] transition-colors"
        >
          Terms of Service
        </a>
      </nav>

      <article id="privacy" className="scroll-mt-28 mb-16">
        <h2 className="text-2xl font-bold text-[#1E1B3A] mb-6 pb-3 border-b border-[#E8E6F0]">Privacy Policy</h2>
        <SectionList sections={PRIVACY} />
      </article>

      <article id="terms" className="scroll-mt-28 mb-12">
        <h2 className="text-2xl font-bold text-[#1E1B3A] mb-6 pb-3 border-b border-[#E8E6F0]">Terms of Service</h2>
        <SectionList sections={TERMS} />
      </article>

      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#F3F0FF] to-[#FCE4EC] border border-[#E8E6F0] text-sm text-[#1E1B3A]">
        Need something corrected, removed or deleted?{" "}
        <Link href="/contact" className="text-[#7B68EE] hover:text-[#6B5CE7] font-semibold">
          Contact us
        </Link>{" "}
        or email{" "}
        <a href={`mailto:${EMAIL}`} className="text-[#7B68EE] hover:text-[#6B5CE7] font-semibold">
          {EMAIL}
        </a>
        .
      </div>
    </div>
  );
}
