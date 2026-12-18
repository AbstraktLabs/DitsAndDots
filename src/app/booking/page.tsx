import { pageMetadata } from '../lib/seo';
import BookingView from './BookingView';

export const metadata = pageMetadata({
  title: 'Book an Appointment',
  description:
    'Schedule a primary care or pediatric visit with Texas Primary & Pediatric Care in Irving or Celina, TX.',
  path: '/booking',
});

export default function Page() {
  return <BookingView />;
}
