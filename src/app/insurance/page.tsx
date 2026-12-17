import { pageMetadata } from '../lib/seo';
import InsuranceView from './InsuranceView';

export const metadata = pageMetadata({
  title: 'Accepted Insurance Plans',
  description:
    'Insurance plans accepted at Texas Primary & Pediatric Care in Irving and Celina, TX, including Blue Cross Blue Shield, Cigna, Aetna, Humana and Medicare.',
  path: '/insurance',
});

export default function Page() {
  return <InsuranceView />;
}
