'use client';

import { useMemo, useRef } from 'react';
import Link from 'next/link';
import { Calendar, Phone, MapPin, Shield, FileCheck2, Accessibility, ArrowRight } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import Breadcrumbs from './Breadcrumbs';
import TableOfContents from './TableOfContents';
import { parseEditorJs } from '../lib/editorParser';
import {
  LEGAL_NAV_LINKS,
  type LegalPageData,
  type LegalPageSlug,
} from '../lib/legalDefaults';

const SLUG_ICONS: Record<LegalPageSlug, React.ElementType> = {
  'privacy-policy': Shield,
  'terms-and-conditions': FileCheck2,
  'accessibility-notice': Accessibility,
};

function formatDate(raw?: string | null): string | null {
  if (!raw) return null;
  const parsed = new Date(raw.includes('T') ? raw : `${raw}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function LegalPageView({
  page,
  activeSlug,
}: {
  page: LegalPageData;
  activeSlug: LegalPageSlug;
}) {
  const articleRef = useRef<HTMLElement>(null);
  const html = useMemo(() => parseEditorJs(page.content), [page.content]);
  const displayDate = formatDate(page.effectiveDate || page.updatedAt);

  return (
    <main className="min-h-screen bg-white font-sans text-slate-700">
      <Header />

      {/* Brand Hero Band */}
      <section className="relative bg-brand-mid pt-28 pb-16 md:pt-36 md:pb-20 text-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Breadcrumbs
            tone="dark"
            items={[{ label: 'Home', href: '/' }, { label: page.title }]}
            className="mb-6"
          />

          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {page.title}
            </h1>

            {page.subtitle && (
              <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                {page.subtitle}
              </p>
            )}

            {displayDate && (
              <div className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white/90">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>Effective / Last Updated: {displayDate}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Document Body */}
          <article
            ref={articleRef}
            className="lg:col-span-8 min-w-0"
          >
            <div
              className="legal-content [&_h2:first-child]:mt-0 [&_a]:text-brand [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-brand-deep [&_a]:transition-colors"
              dangerouslySetInnerHTML={{ __html: html }}
            />

            {/* Practice Contact Box */}
            <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Questions about this policy?
              </h2>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                If you have questions regarding this notice or need assistance, please reach out to
                our office directly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <a
                  href="tel:4694420202"
                  className="flex items-start gap-3 rounded-xl bg-white border border-slate-200/80 p-4 hover:border-brand/50 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <p className="text-slate-600">469-442-0202</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl bg-white border border-slate-200/80 p-4">
                  <MapPin className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Mailing Address</p>
                    <p className="text-slate-600">
                      7429 Las Colinas Blvd, Ste 101, Irving, TX 75063
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Sticky Right Rail: TOC + Related Legal Links */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <TableOfContents contentRef={articleRef} contentKey={html} scrollOffset={110} />

            <nav
              aria-label="Legal documents"
              className="rounded-2xl border border-hairline bg-white p-5"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand mb-3">
                Legal &amp; Compliance
              </p>
              <div className="mb-3 h-px w-full bg-slate-200" />
              <ul className="space-y-1.5">
                {LEGAL_NAV_LINKS.map((item) => {
                  const Icon = SLUG_ICONS[item.slug];
                  const isActive = item.slug === activeSlug;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'bg-brand/10 font-semibold text-brand'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        {!isActive && <ArrowRight className="w-3.5 h-3.5 text-slate-400" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
