import type { Metadata } from 'next';
import { getLegalPageBySlug } from '../lib/api';
import { pageMetadata } from '../lib/seo';
import LegalPageView from '../components/LegalPageView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageBySlug('accessibility-notice');
  return pageMetadata({
    title: page.metaTitle || page.title,
    // CMS meta titles already include the practice name.
    absoluteTitle: Boolean(page.metaTitle),
    description:
      page.metaDescription ||
      page.subtitle ||
      'Website Accessibility Statement for Texas Primary & Pediatric Care.',
    path: '/accessibility-notice',
  });
}

export default async function AccessibilityNoticePage() {
  const page = await getLegalPageBySlug('accessibility-notice');
  return <LegalPageView page={page} activeSlug="accessibility-notice" />;
}
