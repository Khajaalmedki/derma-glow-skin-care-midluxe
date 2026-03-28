'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxImage({
  src,
  alt,
  className = '',
  speed = 0.5,
  isBlur,

}) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    const prefersReducedMotion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      gsap.to(image, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden w-full h-full ${className}`}
    >
      <div
        ref={imageRef}
        className="absolute inset-0 h-[120%] -top-[10%]"
      >
        <img
          src={src}
          alt={alt}
          className={`
            absolute inset-0
            w-full h-full
            object-cover
            transition-all duration-700
            ${isBlur ? 'blur-xs scale-105' : 'blur-0 scale-100'}
          `}

        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
    </div>
  );
}
