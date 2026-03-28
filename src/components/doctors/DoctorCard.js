// src/components/doctors/DoctorCard.jsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ParallaxImage from '@/components/ui/ParallaxImage';
import { X, Award, GraduationCap, Quote } from 'lucide-react';

export default function DoctorCard({ doctor, index }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <ScrollReveal delay={index * 0.1}>
        <div 
          className="group cursor-pointer"
          onClick={() => setIsExpanded(true)}
        >
          {/* Image Container */}
          <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-[var(--color-sand)]">
            <ParallaxImage 
              src={doctor.image}
              alt={doctor.name}
              className="absolute inset-0"
              speed={0.2}
            />
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-[var(--color-charcoal)]/0 group-hover:bg-[var(--color-charcoal)]/20 transition-colors duration-500" />
            
            {/* View Profile indicator */}
            <div className="absolute bottom-6 left-6 right-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
              <span className="inline-block px-6 py-3 bg-white text-[var(--color-charcoal)] text-sm tracking-wider uppercase font-medium">
                View Profile
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-2">
            <h3 className="font-display text-2xl text-[var(--color-charcoal)] group-hover:text-[var(--color-sage-dark)] transition-colors duration-300">
              {doctor.name}
            </h3>
            <p className="text-[var(--color-sage-dark)] font-medium text-sm tracking-wide uppercase">
              {doctor.title}
            </p>
            <p className="text-[var(--color-charcoal)]/60 text-sm">
              {doctor.specialty}
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Expanded Modal */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--color-charcoal)]/90 backdrop-blur-sm"
            onClick={() => setIsExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[var(--color-cream)] rounded-sm"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="relative aspect-square md:aspect-auto">
                  <ParallaxImage 
                    src={doctor.image}
                    alt={doctor.name}
                    className="absolute inset-0"
                    speed={0}
                  />
                </div>

                {/* Content */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className="text-sm tracking-[0.3em] uppercase text-[var(--color-sage-dark)] mb-2">
                    {doctor.title}
                  </span>
                  <h2 className="font-display text-4xl text-[var(--color-charcoal)] mb-4">
                    {doctor.name}
                  </h2>
                  <p className="text-[var(--color-sage-dark)] font-medium mb-6">
                    {doctor.specialty}
                  </p>
                  
                  <p className="text-[var(--color-charcoal)]/70 leading-relaxed mb-8">
                    {doctor.bio}
                  </p>

                  {/* Quote */}
                  <div className="bg-[var(--color-sand)] p-6 mb-8 relative">
                    <Quote className="absolute top-4 left-4 w-8 h-8 text-[var(--color-sage)] opacity-30" />
                    <p className="relative z-10 font-display text-lg italic text-[var(--color-charcoal)] pl-6">
                      "{doctor.quote}"
                    </p>
                  </div>

                  {/* Education */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-5 h-5 text-[var(--color-sage-dark)] mt-0.5" />
                      <div>
                        <h4 className="font-medium text-[var(--color-charcoal)] mb-2">Education</h4>
                        <ul className="space-y-1 text-sm text-[var(--color-charcoal)]/70">
                          {doctor.education.map((edu, i) => (
                            <li key={i}>{edu}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-[var(--color-sage-dark)] mt-0.5" />
                      <div>
                        <h4 className="font-medium text-[var(--color-charcoal)] mb-2">Certifications</h4>
                        <ul className="space-y-1 text-sm text-[var(--color-charcoal)]/70">
                          {doctor.certifications.map((cert, i) => (
                            <li key={i}>{cert}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}