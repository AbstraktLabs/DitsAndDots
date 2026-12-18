import { pageMetadata } from '../lib/seo';
import LocationsView from './LocationsView';

export const metadata = pageMetadata({
  title: 'Irving & Celina, TX Locations',
  description:
    'Addresses, hours and directions for our Irving (Las Colinas Blvd) and Celina (S Preston Rd) primary care and pediatric clinics. Call 469-442-0202.',
  path: '/locations',
});

export default function Page() {
  return <LocationsView />;
}
