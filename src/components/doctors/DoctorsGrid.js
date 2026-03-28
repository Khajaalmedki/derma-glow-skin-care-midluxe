// src/components/doctors/DoctorsGrid.jsx
'use client';

import { doctorsContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import DoctorCard from './DoctorCard';

export default function DoctorsGrid() {
  const { hero, doctors } = doctorsContent;

  return (
    <section className="section-padding bg-[var(--color-cream)] pt-32">
      <div className="container-luxury">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <ScrollReveal>
            <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage-dark)] block mb-6">
              The Team
            </span>
            <h1 className="font-display text-6xl md:text-8xl text-[var(--color-charcoal)] leading-[0.9] mb-6">
              {hero.headline}
              <br />
              <span className="italic text-[var(--color-sage-dark)]">
                {hero.headlineAccent}
              </span>
            </h1>
            <p className="text-xl text-[var(--color-charcoal)]/70 leading-relaxed">
              {hero.description}
            </p>
          </ScrollReveal>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {doctors.map((doctor, index) => (
            <DoctorCard key={doctor.id} doctor={doctor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}