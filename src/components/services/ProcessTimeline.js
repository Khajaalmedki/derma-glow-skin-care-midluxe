// src/components/services/ProcessTimeline.jsx
'use client';

import { servicesContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function ProcessTimeline() {
  const { process } = servicesContent;

  return (
    <section className="section-padding bg-[var(--color-charcoal)] text-white">
      <div className="container-luxury">
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage)] block mb-4">
            The Experience
          </span>
          <h2 className="font-display text-5xl md:text-6xl">
            {process.title}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.steps.map((step, index) => (
            <ScrollReveal key={index} delay={index * 0.15}>
              <div className="relative p-8 border border-white/10 hover:border-[var(--color-sage)]/50 transition-colors duration-500 group h-full">
                <span className="absolute -top-4 left-8 font-display text-6xl text-white/10 group-hover:text-[var(--color-sage)]/30 transition-colors duration-500">
                  {step.number}
                </span>
                <div className="relative pt-8">
                  <h3 className="font-display text-2xl mb-4 text-white group-hover:text-[var(--color-sage)] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
                
                {/* Connector line */}
                {index < process.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[1px] bg-white/20" />
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}