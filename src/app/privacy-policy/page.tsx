import type { Metadata } from 'next';
import { getLegalPageBySlug } from '../lib/api';
import LegalPageView from '../components/LegalPageView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageBySlug('privacy-policy');
  return {
    title: page.metaTitle || `${page.title} | Texas Primary & Pediatric Care`,
    description:
      page.metaDescription ||
      page.subtitle ||
      'Privacy Statement, SMS Privacy Policy, and SMS Terms and Conditions for Texas Primary & Pediatric Care.',
  };
}

export default async function PrivacyPolicyPage() {
  const page = await getLegalPageBySlug('privacy-policy');
  return <LegalPageView page={page} activeSlug="privacy-policy" />;
}
