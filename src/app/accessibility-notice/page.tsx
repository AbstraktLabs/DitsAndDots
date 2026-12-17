import type { Metadata } from 'next';
import { getLegalPageBySlug } from '../lib/api';
import LegalPageView from '../components/LegalPageView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageBySlug('accessibility-notice');
  return {
    title: page.metaTitle || `${page.title} | Texas Primary & Pediatric Care`,
    description:
      page.metaDescription ||
      page.subtitle ||
      'Website Accessibility Statement for Texas Primary & Pediatric Care.',
  };
}

export default async function AccessibilityNoticePage() {
  const page = await getLegalPageBySlug('accessibility-notice');
  return <LegalPageView page={page} activeSlug="accessibility-notice" />;
}
