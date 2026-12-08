'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate(${x * 30}px, ${y * 20}px)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate(${-x * 20}px, ${-y * 15}px)`;
      }
    };
    const el = heroRef.current;
    if (el) el.addEventListener('mousemove', handleMouseMove);
    return () => { if (el) el.removeEventListener('mousemove', handleMouseMove); };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-6"
    >
      {/* Atmospheric depth blobs */}
      <div
        ref={blob1Ref}
        className="blob-1 absolute top-1/4 left-1/4 w-[600px] h-[600px] pointer-events-none"
        style={{ transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}
      />
      <div
        ref={blob2Ref}
        className="blob-2 absolute bottom-1/4 right-1/4 w-[700px] h-[700px] pointer-events-none"
        style={{ transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1)' }}
      />
      <div className="blob-3 absolute top-1/2 right-1/3 w-[400px] h-[400px] pointer-events-none" />

      {/* Dot grid */}
      <div className="dot-grid absolute inset-0 opacity-60 pointer-events-none" />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Headline — text reveal */}
        <div className="overflow-hidden mb-6">
          <h1
            className="font-display font-light text-foreground leading-[1.05] tracking-tight"
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 7rem)',
              animation: 'hero-text-reveal 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s both',
            }}
          >
            Helping humanity<br />
            <span className="text-accent italic">reach its potential.</span>{' '}
          </h1>
        </div>

        {/* Subheadline */}
        <p
          className="anim-in text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-12"
          style={{ animationDelay: '0.5s' }}
        >
          Unlmtd Brands develops products and educational
          experiences that help people unlock
          more of what&apos;s possible.
        </p>

        {/* CTAs */}
        <div
          className="anim-in flex flex-col sm:flex-row gap-4"
          style={{ animationDelay: '0.7s' }}
        >
          <Link
            href="#brands"
            className="group inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-accent hover:text-accent-foreground"
          >
            View Our Products
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}