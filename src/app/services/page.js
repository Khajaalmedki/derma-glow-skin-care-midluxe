// src/app/services/page.js
import ServicesHero from '@/components/services/ServicesHero';
import ServiceDetail from '@/components/services/ServiceDetail';
import ProcessTimeline from '@/components/services/ProcessTimeline';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'Services | Derma Glow',
  description: 'Comprehensive aesthetic dermatology services including laser treatments, hair restoration, and injectables.',
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceDetail />
      <ProcessTimeline />
      <CTASection />
    </>
  );
}