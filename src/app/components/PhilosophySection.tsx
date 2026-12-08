'use client';

import React, { useEffect, useRef } from 'react';

interface PhilosophyCard {
  number: string;
  title: string;
  body: string;
  icon: React.ReactNode;
}

const cards: PhilosophyCard[] = [
  {
    number: '01',
    title: 'Intentional Growth',
    body: 'Small intentional actions repeated consistently produce extraordinary long-term results. Every product we build is designed around this principle.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Simple Systems',
    body: 'The best products simplify complicated problems into repeatable daily habits. Complexity is the enemy of consistency — we remove the friction.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Long-Term Thinking',
    body: 'We build products designed to create meaningful improvements that compound over time. Quick fixes fade — durable systems endure.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const groupRef = useRef<HTMLDivElement>(null);

  // Spotlight
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const handleMove = (e: MouseEvent) => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    };
    group.addEventListener('mousemove', handleMove);
    return () => group.removeEventListener('mousemove', handleMove);
  }, []);

  // Reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-24 md:py-32 border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="reveal text-xs font-medium tracking-widest uppercase text-accent font-sans block mb-4">
              Our Philosophy
            </span>
            <h2
              className="reveal font-display font-light text-foreground leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', transitionDelay: '80ms' }}
            >
              The principles behind<br />everything we build.
            </h2>
          </div>
        </div>

        {/* Philosophy cards — spotlight group */}
        <div ref={groupRef} className="spotlight-group grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <div
              key={card.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="spotlight-card reveal group flex flex-col p-8"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative z-10 flex flex-col flex-1">
                {/* Number */}
                <span className="font-display text-7xl font-light leading-none text-foreground opacity-5 select-none mb-4 block">
                  {card.number}
                </span>

                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6 transition-colors duration-300 group-hover:bg-accent/20">
                  {card.icon}
                </div>

                <h3 className="font-display font-medium text-foreground text-xl mb-3 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans flex-1">
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}