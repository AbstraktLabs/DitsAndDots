import type { Metadata } from 'next';
import Link from 'next/link';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Providers', href: '/providers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white font-sans flex flex-col">
      <Header />
      <section className="flex-1 max-w-xl mx-auto px-6 pt-48 pb-28 text-center space-y-5">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">404</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          We couldn&apos;t find that page
        </h1>
        <p className="text-slate-600 leading-relaxed">
          It may have moved or no longer exists. Try one of these, or call us at{' '}
          <a href="tel:4694420202" className="font-semibold text-brand whitespace-nowrap">
            469-442-0202
          </a>
          .
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl border border-hairline px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
