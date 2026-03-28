// src/app/page.js
import Hero from '@/components/home/Hero';
import ServicesShowcase from '@/components/home/ServicesShowcase';
import StorySection from '@/components/home/StorySection';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';

export const metadata = {
  title: 'Derma Glow | Premium Aesthetic Dermatology',
  description: 'Experience the intersection of medical excellence and aesthetic artistry.',
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <StorySection />
      <Testimonials />
      <CTASection />
    </>
  );
}