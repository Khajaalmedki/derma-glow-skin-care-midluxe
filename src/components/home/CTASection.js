// src/components/home/CTASection.jsx
'use client';

import { homeContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import MagneticButton from '@/components/ui/MagneticButton';
import ParallaxImage from '@/components/ui/ParallaxImage';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  const { cta } = homeContent;

  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ParallaxImage 
          src={cta.backgroundImage}
          alt="Luxury spa environment"
          className="absolute inset-0"
          speed={0.3}
        />
        <div className="absolute inset-0 bg-[var(--color-charcoal)]/70" />
      </div>

      {/* Content */}
      <div className="container-luxury relative z-10 py-24">
        <div className="max-w-3xl mx-auto text-center text-white">
          <ScrollReveal>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl mb-6 leading-[0.9]">
              {cta.headline}
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/80 mb-12 max-w-xl mx-auto">
              {cta.subtext}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <MagneticButton 
              onClick={() => window.location.href = '/contact'}
              className="bg-white text-[var(--color-charcoal)] hover:bg-[var(--color-sage)] hover:text-white"
            >
              {cta.buttonText}
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}