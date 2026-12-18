import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findDoctor, listDoctors } from '../../lib/cmsContent';
import { pageMetadata, plainText, truncateText } from '../../lib/seo';
import DoctorDetailView from './DoctorDetailView';

export const revalidate = 60;

type Props = { params: Promise<{ id: string }> };

// Builds known providers up front; new ones render on first visit.
export async function generateStaticParams() {
  const doctors = await listDoctors();
  return doctors.filter((d) => d.slug).map((d) => ({ id: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const doctor = await findDoctor(id);
  if (!doctor) notFound();

  return pageMetadata({
    title: doctor.specialty ? `${doctor.name}, ${doctor.specialty}` : doctor.name,
    description: truncateText(
      plainText(doctor.bio) ||
        `${doctor.name} sees patients at Texas Primary & Pediatric Care in Irving and Celina, Texas.`
    ),
    path: `/providers/${doctor.slug || doctor.id}`,
    image: doctor.imageUrl,
  });
}

export default async function ProviderPage({ params }: Props) {
  const { id } = await params;
  const doctor = await findDoctor(id);
  if (!doctor) notFound();
  return <DoctorDetailView doctor={doctor} />;
}
