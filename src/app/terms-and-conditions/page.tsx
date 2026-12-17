import type { Metadata } from 'next';
import { getLegalPageBySlug } from '../lib/api';
import LegalPageView from '../components/LegalPageView';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageBySlug('terms-and-conditions');
  return {
    title: page.metaTitle || `${page.title} | Texas Primary & Pediatric Care`,
    description:
      page.metaDescription ||
      page.subtitle ||
      'Terms & Conditions governing use of the Texas Primary & Pediatric Care website.',
  };
}

export default async function TermsAndConditionsPage() {
  const page = await getLegalPageBySlug('terms-and-conditions');
  return <LegalPageView page={page} activeSlug="terms-and-conditions" />;
}
