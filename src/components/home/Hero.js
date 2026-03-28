// src/components/home/Hero.jsx
'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { homeContent } from '@/config/dataConfig';
import MagneticButton from '@/components/ui/MagneticButton';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        headlineRef.current,
        { y: 100, opacity: 0, rotateX: -45 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.2 }
      )
      .fromTo(
        subheadlineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.4'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-cream)]"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Abstract gradient shapes */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-[var(--color-rose)] rounded-full blur-[120px] opacity-30 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-sage)] rounded-full blur-[100px] opacity-20" />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(var(--color-charcoal) 1px, transparent 1px),
                              linear-gradient(90deg, var(--color-charcoal) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Content */}
      <div className="container-luxury relative z-10 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="mb-6 overflow-hidden">
            <span className="inline-block text-sm tracking-[0.4em] uppercase text-[var(--color-sage-dark)] font-medium">
              Premium Aesthetic Dermatology
            </span>
          </div>

          {/* Main Headline */}
          <div ref={headlineRef} className="mb-8 perspective-1000">
            <h1 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-tight text-[var(--color-charcoal)]">
              {homeContent.hero.headline}
              <br />
              <span className="italic text-[var(--color-sage-dark)]">
                {homeContent.hero.headlineAccent}
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <p 
            ref={subheadlineRef}
            className="text-lg md:text-xl text-[var(--color-charcoal)]/70 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          >
            {homeContent.hero.subheadline}
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton onClick={() => window.location.href = '/contact'}>
              {homeContent.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            
            <Link 
              href="/services"
              className="group flex items-center gap-3 px-8 py-4 text-[var(--color-charcoal)] hover:text-[var(--color-sage-dark)] transition-colors duration-300"
            >
              <span className="w-12 h-12 rounded-full border border-current flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
              </span>
              <span className="font-medium tracking-wide">{homeContent.hero.ctaSecondary}</span>
            </Link>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-8 hidden lg:block">
          <div className="glass px-6 py-4 rounded-sm">
            <div className="text-3xl font-display text-[var(--color-charcoal)]">15k+</div>
            <div className="text-xs uppercase tracking-wider text-[var(--color-taupe)]">Procedures</div>
          </div>
        </div>

        <div className="absolute top-40 right-8 hidden lg:block">
          <div className="glass px-6 py-4 rounded-sm">
            <div className="text-3xl font-display text-[var(--color-charcoal)]">98%</div>
            <div className="text-xs uppercase tracking-wider text-[var(--color-taupe)]">Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-[var(--color-charcoal)] animate-pulse" />
      </div>
    </section>
  );
}