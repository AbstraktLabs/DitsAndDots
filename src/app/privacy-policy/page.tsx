import type { Metadata } from 'next';
import { getLegalPageBySlug } from '../lib/api';
import { pageMetadata } from '../lib/seo';
import LegalPageView from '../components/LegalPageView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageBySlug('privacy-policy');
  return pageMetadata({
    title: page.metaTitle || page.title,
    // CMS meta titles already include the practice name.
    absoluteTitle: Boolean(page.metaTitle),
    description:
      page.metaDescription ||
      page.subtitle ||
      'Privacy Statement, SMS Privacy Policy, and SMS Terms and Conditions for Texas Primary & Pediatric Care.',
    path: '/privacy-policy',
  });
}

export default async function PrivacyPolicyPage() {
  const page = await getLegalPageBySlug('privacy-policy');
  return <LegalPageView page={page} activeSlug="privacy-policy" />;
}
