import { listServices } from '../lib/cmsContent';
import { pageMetadata } from '../lib/seo';
import { toServiceItem } from './serviceItem';
import ServicesView from './ServicesView';

export const revalidate = 60;

export const metadata = pageMetadata({
  title: 'Primary Care & Pediatric Services',
  description:
    'Primary care, pediatric and endocrinology services at Texas Primary & Pediatric Care in Irving and Celina, TX, from annual physicals to well-child visits.',
  path: '/services',
});

export default async function Page() {
  const services = await listServices();
  return <ServicesView initialServices={services.map(toServiceItem)} />;
}
