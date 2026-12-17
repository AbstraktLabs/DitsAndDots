import type { Metadata } from 'next';
import { findService, listServices } from '../../lib/cmsContent';
import { serviceMissing } from '../../lib/legacyRedirects';
import { pageMetadata, plainText, truncateText } from '../../lib/seo';
import ServiceDetailView from './ServiceDetailView';

export const revalidate = 60;

type Props = { params: Promise<{ id: string }> };

// Builds known services up front; new ones render on first visit.
export async function generateStaticParams() {
  const services = await listServices();
  return services.filter((s) => s.slug).map((s) => ({ id: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = await findService(id);
  if (!service) serviceMissing(id);

  const name = service.title || service.name;
  return pageMetadata({
    title: `${name} in Irving & Celina, TX`,
    description: truncateText(
      plainText(service.excerpt) ||
        plainText(service.description) ||
        `${name} at Texas Primary & Pediatric Care in Irving and Celina, Texas.`
    ),
    path: `/services/${service.slug || service.id}`,
    image: service.imageUrl,
  });
}

export default async function ServicePage({ params }: Props) {
  const { id } = await params;
  const service = await findService(id);
  if (!service) serviceMissing(id);
  return <ServiceDetailView service={service} />;
}
