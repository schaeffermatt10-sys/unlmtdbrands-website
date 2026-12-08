'use client';

import React, { useEffect, useRef } from 'react';

export default function MissionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  // Scroll scrub effect on mission headline
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef?.current || !textRef?.current) return;
      const rect = sectionRef?.current?.getBoundingClientRect();
      const windowH = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (windowH - rect?.top) / (windowH + rect?.height * 0.4)));
      const pos = 100 - progress * 100;
      textRef.current.style.backgroundPosition = `${pos}% 0`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.1 }
    );
    sectionRef?.current?.querySelectorAll('.reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="mission"
      ref={sectionRef}
      className="relative py-12 md:py-[4.5rem] border-t border-border"
    >
      {/* Background accent */}
      <div className="blob-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-5xl">
          {/* Label */}
          <div className="reveal mb-10 flex items-center gap-4">
            <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground font-sans">
              Our Mission
            </span>
            <div className="h-px flex-1 rule-gradient" />
          </div>

          {/* Scroll-scrub headline */}
          <h2
            ref={textRef}
            className="scroll-scrub font-display font-light leading-[1.1] tracking-tight"
            style={{ fontSize: 'clamp(1.8rem, 4.5vw, 4rem)' }}
          >
            We believe human potential is far greater than most people realize.
            Our mission is to create products that help people think better,
            perform at a higher level, and become more intentional in every area
            of life.
          </h2>

          {/* Decorative bottom line */}
          <div className="reveal mt-16 flex items-center gap-6" style={{ transitionDelay: '200ms' }}>
            <div className="h-px flex-1 rule-gradient" />
          </div>
        </div>
      </div>
    </section>
  );
}