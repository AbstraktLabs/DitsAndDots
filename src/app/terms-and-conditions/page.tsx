import type { Metadata } from 'next';
import { getLegalPageBySlug } from '../lib/api';
import { pageMetadata } from '../lib/seo';
import LegalPageView from '../components/LegalPageView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageBySlug('terms-and-conditions');
  return pageMetadata({
    title: page.metaTitle || page.title,
    // CMS meta titles already include the practice name.
    absoluteTitle: Boolean(page.metaTitle),
    description:
      page.metaDescription ||
      page.subtitle ||
      'Terms & Conditions governing use of the Texas Primary & Pediatric Care website.',
    path: '/terms-and-conditions',
  });
}

export default async function TermsAndConditionsPage() {
  const page = await getLegalPageBySlug('terms-and-conditions');
  return <LegalPageView page={page} activeSlug="terms-and-conditions" />;
}
