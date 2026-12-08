'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Brand {
  name: string;
  tagline: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  link?: string;
  buttonLabel?: string;
}

const brands: Brand[] = [
{
  name: 'Mental Reps: For Athletes',
  description:
  'Mental training system designed to help athletes develop faster.',
  category: 'Athletic Performance',
  tagline: '',
  image: "/assets/images/ChatGPT_Image_Jul_2__2026__11_46_31_AM-1783007206774.png",
  imageAlt: 'Mental Reps app icon',
  link: 'https://apps.apple.com/us/app/mental-reps-for-athletes/id6769221791',
  buttonLabel: 'Download App'
},
{
  name: 'MindFULL Athlete',
  description:
  'Helping high-performing athletes get out of their own way and reach their potential.',
  category: 'Athletic Performance',
  tagline: '',
  image: "/assets/images/MindFULL_Athlete-1783006951586.png",
  imageAlt: 'MindFULL Athlete brain icon',
  link: 'https://www.youtube.com/@mindfullathlete',
  buttonLabel: 'Learn More'
},
{
  name: 'FREEBEING',
  description:
  'Helping you remember who you are: a sovereign, limitless being.',
  category: 'Personal Growth',
  tagline: '',
  image: "/assets/images/wave-1782944499908.png",
  imageAlt: 'Freebeing wave logo',
  link: 'https://www.youtube.com/@FREEBEINGGG',
  buttonLabel: 'Learn More'
}];


export default function BrandsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const groupRef = useRef<HTMLDivElement>(null);

  // Spotlight effect
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const handleMove = (e: MouseEvent) => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      });
    };
    group.addEventListener('mousemove', handleMove);
    return () => group.removeEventListener('mousemove', handleMove);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.1, rootMargin: '0px 0px -80px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="brands" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="reveal font-display font-light text-foreground leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', transitionDelay: '80ms' }}>
            Products built with purpose.
          </h2>
        </div>

        {/* Cards grid — spotlight group */}
        <div ref={groupRef} className="spotlight-group grid grid-cols-1 md:grid-cols-3 gap-5">
          {brands.map((brand, i) =>
          <div
            key={brand.name}
            ref={(el) => {cardsRef.current[i] = el;}}
            className={`spotlight-card reveal flex flex-col overflow-hidden`}
            style={{ transitionDelay: `${i * 100}ms` }}>
            
              {/* Card image */}
              <div className="relative h-52 overflow-hidden rounded-t-[calc(var(--radius)-1px)]">
                <AppImage
                src={brand.image}
                alt={brand.imageAlt}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw" />
              
                {/* Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              </div>

              {/* Card content */}
              <div className="relative z-10 flex flex-col flex-1 p-6">
                <h3 className="font-display font-medium text-foreground text-2xl mb-2 tracking-tight">
                  {brand.name}
                </h3>
                <p className="text-sm text-accent font-medium mb-3 font-sans italic">
                  {brand.tagline}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans flex-1">
                  {brand.description}
                </p>

                {brand.link && brand.buttonLabel &&
              <div className="mt-6 pt-5 border-t border-border">
                    <a
                  href={brand.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-foreground hover:text-accent transition-colors duration-200 font-sans">
                  
                      {brand.buttonLabel}
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
              }
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}