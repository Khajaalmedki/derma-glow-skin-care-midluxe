// src/components/ui/TextReveal.jsx
'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function TextReveal({ 
  children, 
  className = '', 
  delay = 0,
  splitBy = 'lines', // 'lines', 'words', 'chars'
  stagger = 0.05
}) {
  const textRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Split text
    const split = new SplitType(text, { types: splitBy });
    
    // Set initial state
    gsap.set(split[splitBy], { 
      y: '100%', 
      opacity: 0,
      rotateX: -90
    });

    // Animate
    const animation = gsap.to(split[splitBy], {
      y: '0%',
      opacity: 1,
      rotateX: 0,
      duration: 1,
      stagger: stagger,
      delay: delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: text,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    return () => {
      split.revert();
      animation.kill();
    };
  }, [delay, splitBy, stagger]);

  return (
    <div ref={textRef} className={`overflow-hidden ${className}`} style={{ perspective: '1000px' }}>
      {children}
    </div>
  );
}