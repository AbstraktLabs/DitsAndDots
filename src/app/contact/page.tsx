import { pageMetadata } from '../lib/seo';
import ContactView from './ContactView';

export const metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Call 469-442-0202 or send a message to Texas Primary & Pediatric Care. Reach our Irving and Celina, TX clinics for appointments and questions.',
  path: '/contact',
});

export default function Page() {
  return <ContactView />;
}
