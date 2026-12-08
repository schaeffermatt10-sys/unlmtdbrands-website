'use client';

import React, { useEffect, useRef } from 'react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef?.current?.querySelectorAll('.reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <span className="reveal text-xs font-medium tracking-widest uppercase text-accent font-sans block mb-6">
            About
          </span>
          <h2
            className="reveal text-shimmer font-display font-light leading-tight mb-8"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', transitionDelay: '80ms' }}
          >
            About Unlmtd Brands
          </h2>
          <p
            className="reveal text-muted-foreground text-base leading-relaxed font-sans mb-8"
            style={{ transitionDelay: '160ms' }}
          >
            Unlmtd Brands LLC is an independent company focused on
            building thoughtful products that help people unlock their
            potential. From athletic performance to personal growth, every
            product shares one purpose: helping people become better through
            intentional daily practice.
          </p>
        </div>
      </div>
    </section>
  );
}