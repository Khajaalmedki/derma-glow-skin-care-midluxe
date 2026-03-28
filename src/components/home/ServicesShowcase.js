// src/components/home/ServicesShowcase.jsx
'use client';

import { useRef } from 'react';
import { homeContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ParallaxImage from '@/components/ui/ParallaxImage';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesShowcase() {
  const sectionRef = useRef(null);
  const { services } = homeContent;

  return (
    <section ref={sectionRef} className="section-padding bg-[var(--color-cream)] overflow-hidden">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24 gap-6">
          <ScrollReveal>
            <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage-dark)] block mb-4">
              Our Expertise
            </span>
            <h2 className="font-display text-5xl md:text-7xl text-[var(--color-charcoal)]">
              {services.sectionTitle}
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2} className="md:max-w-md">
            <p className="text-[var(--color-charcoal)]/70 text-lg">
              {services.sectionSubtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* Services Grid - Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8">
          {services.items.map((service, index) => (
            <ScrollReveal 
              key={service.id} 
              delay={index * 0.1}
              className={`
                group relative
                ${index === 0 ? 'lg:col-span-7 lg:row-span-2' : ''}
                ${index === 1 ? 'lg:col-span-5' : ''}
                ${index === 2 ? 'lg:col-span-5' : ''}
                ${index === 3 ? 'lg:col-span-7' : ''}
              `}
            >
              <Link href={service.link} className="block relative h-full">
                {/* Card Container */}
                <div className="relative h-[400px] md:h-[500px] overflow-hidden bg-[var(--color-sand)]">
                  {/* Image */}
                  <ParallaxImage 
                    src={service.image}
                    alt={service.title}
                    isBlur={false}
                    className="absolute inset-0"
                    speed={0.3}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-white">
                    <div className="flex justify-between items-start">
                      <span className="text-xs tracking-[0.2em] uppercase opacity-80">
                        0{index + 1}
                      </span>
                      <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300 transform group-hover:rotate-45">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-display text-3xl md:text-4xl mb-2 transform group-hover:translate-y-[-4px] transition-transform duration-500">
                        {service.title}
                      </h3>
                      <p className="text-white/80 text-sm md:text-base max-w-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-4 mt-4 text-xs tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <span>{service.price}</span>
                        <span className="w-1 h-1 rounded-full bg-white/50" />
                        <span>{service.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* View All CTA */}
        <ScrollReveal delay={0.4} className="mt-16 text-center">
          <Link 
            href={services.ctaLink}
            className="inline-flex items-center gap-2 text-[var(--color-charcoal)] hover:text-[var(--color-sage-dark)] transition-colors duration-300 group"
          >
            <span className="text-sm tracking-[0.2em] uppercase font-medium">
              {services.ctaText}
            </span>
            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}