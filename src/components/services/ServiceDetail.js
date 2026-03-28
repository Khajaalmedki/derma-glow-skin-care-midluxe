// src/components/services/ServiceDetail.jsx
'use client';

import { servicesContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ParallaxImage from '@/components/ui/ParallaxImage';
import { Clock, Calendar, DollarSign } from 'lucide-react';

export default function ServiceDetail() {
  const { categories } = servicesContent;

  return (
    <section className="section-padding bg-[var(--color-cream)]">
      <div className="container-luxury space-y-32">
        {categories.map((category, catIndex) => (
          <div key={category.id} className="scroll-mt-24" id={category.id}>
            {/* Category Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <div className="lg:col-span-4">
                <ScrollReveal>
                  <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage-dark)] block mb-4">
                    Category 0{catIndex + 1}
                  </span>
                  <h2 className="font-display text-4xl md:text-5xl text-[var(--color-charcoal)] mb-4">
                    {category.title}
                  </h2>
                  <p className="text-[var(--color-charcoal)]/70">
                    {category.description}
                  </p>
                </ScrollReveal>
              </div>
            </div>

            {/* Treatments Grid */}
            <div className="space-y-8">
              {category.treatments.map((treatment, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <div className="group grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 bg-white hover:bg-[var(--color-sand)] transition-colors duration-500 rounded-sm">
                    {/* Image */}
                    <div className="lg:col-span-4 relative aspect-[4/3] overflow-hidden rounded-sm">
                      <ParallaxImage 
                        src={treatment.image}
                        alt={treatment.name}
                        className="absolute inset-0"
                        speed={0.1}
                      />
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-8 flex flex-col justify-center">
                      <h3 className="font-display text-2xl md:text-3xl text-[var(--color-charcoal)] mb-4 group-hover:text-[var(--color-sage-dark)] transition-colors duration-300">
                        {treatment.name}
                      </h3>
                      <p className="text-[var(--color-charcoal)]/70 mb-6 leading-relaxed">
                        {treatment.description}
                      </p>
                      
                      {/* Meta info */}
                      <div className="flex flex-wrap gap-6 text-sm">
                        <div className="flex items-center gap-2 text-[var(--color-charcoal)]/60">
                          <Clock className="w-4 h-4" />
                          <span>{treatment.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[var(--color-charcoal)]/60">
                          <Calendar className="w-4 h-4" />
                          <span>Recovery: {treatment.recovery}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[var(--color-sage-dark)] font-medium">
                          <DollarSign className="w-4 h-4" />
                          <span>{treatment.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}