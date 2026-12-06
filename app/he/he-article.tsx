import type { ReactNode } from "react";

export type HeFaq = { q: string; a: string };

/**
 * Shared frame for the Hebrew landing pages: right-to-left wrapper, FAQ
 * structured data, the visible FAQ and the footer. Page content goes in
 * `children`, between the intro and the FAQ.
 */
export function HeArticle({
  eyebrow,
  title,
  intro,
  faq,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  faq: HeFaq[];
  updated: string;
  children: ReactNode;
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "he",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main dir="rtl" lang="he" className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {title}
        </h1>
        <div className="mt-4 text-lg text-slate-700">{intro}</div>

        {children}

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">שאלות נפוצות</h2>
          <div className="mt-5 space-y-4">
            {faq.map((f) => (
              <details
                key={f.q}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <summary className="cursor-pointer font-semibold text-slate-900">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-600">
          עודכן: {updated}.{" "}
          <a className="underline" href="mailto:info@axlescan.com">
            info@axlescan.com
          </a>
        </footer>
      </article>
    </main>
  );
}
