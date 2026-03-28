// src/components/home/Testimonials.jsx
'use client';

import { useState } from 'react';
import { homeContent } from '@/config/dataConfig';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Image from 'next/image';

export default function Testimonials() {
  const { testimonials } = homeContent;
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.items.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.items.length) % testimonials.items.length);

  return (
    <section className="section-padding bg-[var(--color-cream)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--color-rose)] opacity-30" />
      
      <div className="container-luxury relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Left side - Title */}
          <div className="lg:col-span-4">
            <ScrollReveal>
              <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage-dark)] block mb-4">
                Testimonials
              </span>
              <h2 className="font-display text-5xl md:text-6xl text-[var(--color-charcoal)] mb-8">
                {testimonials.sectionTitle}
              </h2>
              
              {/* Navigation */}
              <div className="flex gap-4">
                <button
                  onClick={prev}
                  className="w-12 h-12 rounded-full border border-[var(--color-charcoal)]/20 flex items-center justify-center hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-12 h-12 rounded-full border border-[var(--color-charcoal)]/20 flex items-center justify-center hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right side - Testimonial Content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <Quote className="w-16 h-16 text-[var(--color-sage)] opacity-20 mb-6" />
                
                <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl text-[var(--color-charcoal)] leading-snug mb-8">
                  "{testimonials.items[current].quote}"
                </blockquote>
                
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={testimonials.items[current].image}
                      alt={testimonials.items[current].author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-medium text-[var(--color-charcoal)] text-lg">
                      {testimonials.items[current].author}
                    </div>
                    <div className="text-[var(--color-taupe)] text-sm">
                      {testimonials.items[current].role}
                    </div>
                  </div>
                </div>

                {/* Progress dots */}
                <div className="flex gap-2 mt-12">
                  {testimonials.items.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrent(index)}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        index === current 
                          ? 'w-8 bg-[var(--color-sage-dark)]' 
                          : 'w-2 bg-[var(--color-charcoal)]/20 hover:bg-[var(--color-charcoal)]/40'
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}