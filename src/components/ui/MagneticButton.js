// src/components/ui/MagneticButton.jsx
'use client';

import { useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function MagneticButton({ 
  children, 
  className = '', 
  strength = 0.3,
  onClick
}) {
  const buttonRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  return (
    <div 
      className={`inline-block ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <button
        ref={buttonRef}
        className={`
          relative overflow-hidden
          px-8 py-4
          font-medium tracking-wide
          transition-all duration-300
          ${isHovered ? 'scale-105' : 'scale-100'}
        `}
        style={{
          backgroundColor: isHovered ? 'var(--color-sage)' : 'var(--color-charcoal)',
          color: 'white',
          borderRadius: '2px',
        }}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
        
        <div 
          className="absolute inset-0 -z-0 transition-transform duration-500 ease-out"
          style={{
            backgroundColor: 'var(--color-sage-dark)',
            transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
          }}
        />
      </button>
    </div>
  );
}