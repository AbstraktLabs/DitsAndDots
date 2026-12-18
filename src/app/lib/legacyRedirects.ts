import { notFound, permanentRedirect } from 'next/navigation';

/**
 * Addresses from the previous tppcare.com website.
 *
 * People and search engines still hold links to these. Once this site is on
 * that domain they would all land on "not found" and the pages would drop out
 * of Google, so each one is sent to the closest page here instead.
 *
 * Nothing is sent to the home page: a redirect to an unrelated page reads to
 * Google as a mistake. Pages with no real match go to their section's list.
 */

/** Old addresses with no page of their own here, so they can always redirect. */
export const LEGACY_PAGE_REDIRECTS: { source: string; destination: string }[] = [
  { source: '/contactus', destination: '/contact' },
  { source: '/schedule', destination: '/booking' },
  { source: '/testimonials', destination: '/about' },
  { source: '/contents/insurance', destination: '/insurance' },
  { source: '/contents/privacy-policy', destination: '/privacy-policy' },
  { source: '/contents/immigration-physical', destination: '/services' },
  { source: '/location/tx/celina', destination: '/locations' },
  { source: '/location/tx/irving/las-colinas', destination: '/locations' },
  { source: '/provider', destination: '/providers' },
  { source: '/provider/amit-bajaj-md', destination: '/providers/amit-bajaj' },
  { source: '/provider/bishwas-upadhyay-md', destination: '/providers/bhishwas-upadhyay' },
  { source: '/provider/charulata-seshadri-aprn-fnp-c', destination: '/providers/charulata-seshadri' },
  { source: '/provider/leena-shrestha-aprn-fnp-c', destination: '/providers/leena-shrestha' },
  { source: '/provider/priyanka-agarwal-md', destination: '/providers/priyanka-agarwal' },
  { source: '/provider/suja-indira-aprn-fnp-c', destination: '/providers/suja-indira' },
];

/**
 * Old /services/<slug> addresses.
 *
 * These share a path with services added in the CMS, so they are not fixed
 * redirects: a service created later with one of these slugs must win. They
 * only apply when no service exists at the address.
 */
const LEGACY_SERVICES: Record<string, string> = {
  physicals: '/services/annual-physical',
  'school-physicals': '/services/annual-physical',
  'camp-physicals': '/services/annual-physical',
  'sports-physicals': '/services/annual-physical',
  'pediatric-growth-and-developmental-screening': '/services/well-child-visit',
  'endocrinology-services': '/services/diabetes',
  pediatrics: '/services',
  'sick-visits': '/services',
  vaccinations: '/services',
  'travel-medicine': '/services',
  'womens-health': '/services',
  'chronic-disease-management': '/services',
  'labs-and-diagnostics-tests': '/services',
  'office-procedures': '/services',
  'ear-piercing': '/services',
  'immigration-medical-examination': '/services',
};

/** Old blog addresses that are not posts on this site (yet): same rule as above. */
const LEGACY_BLOG: Record<string, string> = {
  archive: '/blog',
  'from-toddlers-to-adults-why-your-family-needs-a-combined-primary-pediatric-clinic': '/blog',
  'immigration-physical-what-to-expect': '/blog',
  'navigating-growth-milestones-the-ultimate-parents-guide-to-pediatric-well-child-visits': '/blog',
  'the-power-of-preventive-care-why-you-shouldnt-skip-your-adult-annual-physical': '/blog',
  'why-wellnessannual-physical-exams-are-important-at-every-stage-of-life': '/blog',
};

function lookup(map: Record<string, string>, slug: string): string | null {
  const key = slug.toLowerCase();
  return Object.hasOwn(map, key) ? map[key] : null;
}

/** For a service page that found nothing: redirect an old address, else 404. */
export function serviceMissing(slug: string): never {
  const to = lookup(LEGACY_SERVICES, slug);
  if (to) permanentRedirect(to);
  notFound();
}

/** For a blog post page that found nothing: redirect an old address, else 404. */
export function blogPostMissing(slug: string): never {
  const to = lookup(LEGACY_BLOG, slug);
  if (to) permanentRedirect(to);
  notFound();
}
