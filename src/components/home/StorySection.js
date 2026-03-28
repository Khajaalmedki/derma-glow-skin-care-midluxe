// src/components/home/StorySection.jsx
'use client';

import { homeContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ParallaxImage from '@/components/ui/ParallaxImage';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import TextReveal from '@/components/ui/TextReveal';

export default function StorySection() {
  const { story } = homeContent;

  return (
    <section className="section-padding bg-[var(--color-sand)] overflow-hidden">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <ScrollReveal className="relative">
            <div className="relative aspect-[4/5] lg:aspect-[3/4]">
              <ParallaxImage 
                src={story.image}
                alt="Derma Glow Clinic Interior"
                className="absolute inset-0 rounded-sm"
                speed={0.2}
              />
              {/* Floating accent */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[var(--color-sage)] opacity-20 blur-3xl" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-8 -right-4 lg:right-8 glass p-6 rounded-sm shadow-xl max-w-xs">
              <div className="font-display text-4xl text-[var(--color-charcoal)] mb-1">
                <AnimatedCounter value={8} suffix="+" />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-[var(--color-taupe)]">
                Years of Excellence
              </div>
            </div>
          </ScrollReveal>

          {/* Content Side */}
          <div className="lg:pl-12">
            <ScrollReveal>
              <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage-dark)] block mb-6">
                About Us
              </span>
            </ScrollReveal>

            <TextReveal splitBy="lines">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[var(--color-charcoal)] mb-8 leading-[1.1]">
                {story.headline}
              </h2>
            </TextReveal>

            <div className="space-y-6 mb-12">
              {story.paragraphs.map((paragraph, index) => (
                <ScrollReveal key={index} delay={0.2 + (index * 0.1)}>
                  <p className="text-[var(--color-charcoal)]/70 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                </ScrollReveal>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[var(--color-charcoal)]/10">
              {story.stats.map((stat, index) => (
                <ScrollReveal key={index} delay={0.4 + (index * 0.1)}>
                  <div className="space-y-2">
                    <div className="font-display text-4xl md:text-5xl text-[var(--color-charcoal)]">
                      <AnimatedCounter 
                        value={stat.value} 
                        suffix={stat.suffix}
                        duration={2.5}
                      />
                    </div>
                    <div className="text-sm text-[var(--color-charcoal)]/60 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}