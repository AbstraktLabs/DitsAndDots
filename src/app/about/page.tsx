import { pageMetadata } from '../lib/seo';
import AboutView from './AboutView';

export const metadata = pageMetadata({
  title: 'About Our Practice',
  description:
    'Meet the team behind Texas Primary & Pediatric Care: family medicine and pediatrics for adults and children in Irving, Celina and across North Texas.',
  path: '/about',
});

export default function Page() {
  return <AboutView />;
}
