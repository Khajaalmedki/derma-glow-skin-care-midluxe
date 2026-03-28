// src/app/doctors/page.js
import DoctorsGrid from '@/components/doctors/DoctorsGrid';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'Our Doctors | Derma Glow',
  description: 'Meet our board-certified dermatologists and aesthetic specialists.',
};

export default function DoctorsPage() {
  return (
    <>
      <DoctorsGrid />
      <CTASection />
    </>
  );
}