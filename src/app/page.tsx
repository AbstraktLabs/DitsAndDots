import AboutSection from './components/AboutSection';
import DoctorsCarousel from './components/DoctorsCaraousel';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import Map from './components/Map';
import Footer from './components/Footer';
import Blog from './components/Blog';
import GoogleReviewCarousel from './components/GoogleReviewCarousel';
import AffiliationsSection from './components/Affilationsection';
import Contact from './components/Contact';
import MissionSection from './components/MissionSection';
import { pageMetadata } from './lib/seo';

export const metadata = pageMetadata({
  title: 'Texas Primary & Pediatric Care | Irving & Celina, TX',
  absoluteTitle: true,
  description:
    'Family medicine and pediatric care in Irving and Celina, Texas. Same-day appointments, most major insurance accepted. Call 469-442-0202.',
  path: '/',
});

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Header />
      <Hero />
      <MissionSection />
      <AboutSection />
      <DoctorsCarousel />
      {/* <AffiliationsSection /> */}
      <ServicesSection />
      <GoogleReviewCarousel />
      <Blog />
      <Map />
      <Contact />
      <Footer />
    </main>
  );
}