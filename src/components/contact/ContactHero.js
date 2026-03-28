// src/components/contact/ContactHero.jsx
'use client';

import { contactContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import TextReveal from '@/components/ui/TextReveal';

export default function ContactHero() {
  const { hero } = contactContent;

  return (
    <section className="relative min-h-[50vh] flex items-center bg-[var(--color-cream)] pt-32 pb-20">
      <div className="container-luxury">
        <div className="max-w-4xl">
          <ScrollReveal>
            <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage-dark)] block mb-6">
              Get in Touch
            </span>
          </ScrollReveal>
          
          <TextReveal splitBy="lines">
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-[var(--color-charcoal)] leading-[0.9] mb-8">
              {hero.headline}
              <br />
              <span className="italic text-[var(--color-sage-dark)]">
                {hero.headlineAccent}
              </span>
            </h1>
          </TextReveal>

          <ScrollReveal delay={0.3}>
            <p className="text-xl text-[var(--color-charcoal)]/70 max-w-2xl leading-relaxed">
              {hero.description}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}