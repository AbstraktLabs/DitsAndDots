import { listDoctors } from '../lib/cmsContent';
import { pageMetadata } from '../lib/seo';
import ProvidersView from './ProvidersView';

export const revalidate = 60;

export const metadata = pageMetadata({
  title: 'Our Doctors & Providers',
  description:
    'Meet the physicians and nurse practitioners at Texas Primary & Pediatric Care, caring for adults and children in Irving and Celina, TX.',
  path: '/providers',
});

export default async function Page() {
  const doctors = await listDoctors();
  // Cards need no bio; leaving it out keeps the page payload small.
  return (
    <ProvidersView
      initialProviders={doctors.map(({ id, name, slug, specialty, imageUrl }) => ({
        id,
        name,
        slug,
        specialty,
        imageUrl,
      }))}
    />
  );
}
