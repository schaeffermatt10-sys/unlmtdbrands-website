'use client';

import React, { useEffect, useRef } from 'react';

export default function ContactSection() {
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
      id="contact"
      ref={sectionRef}
      className="relative py-12 md:py-16 border-t border-border"
    >
      {/* Ambient glow */}
      <div className="blob-1 absolute bottom-0 right-1/4 w-[500px] h-[300px] opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <span className="reveal text-xs font-medium tracking-widest uppercase text-accent font-sans block mb-6">
              Contact
            </span>
            <h2
              className="reveal font-display font-light text-foreground leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', transitionDelay: '80ms' }}
            >
              Let&apos;s connect.
            </h2>
            <p
              className="reveal text-muted-foreground text-base leading-relaxed font-sans max-w-md"
              style={{ transitionDelay: '160ms' }}
            >
              Whether you&apos;re interested in partnering, have a question about
              our products, or just want to say hello — we&apos;d love to hear from you.
            </p>
          </div>

          {/* Right — contact links */}
          <div className="flex flex-col gap-6 justify-center">
            {/* Email */}
            <div
              className="reveal group flex items-center gap-5 p-6 rounded-xl border border-border bg-card hover:border-accent/40 transition-all duration-300 cursor-pointer"
              style={{ transitionDelay: '100ms' }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent flex-shrink-0 transition-colors duration-300 group-hover:bg-accent/20">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-muted-foreground tracking-wider uppercase font-sans mb-1">Email</p>
                <a
                  href="mailto:hello@unlmtdpotential.com"
                  className="text-foreground font-medium text-sm hover:text-accent transition-colors duration-200 font-sans"
                >
                  hello@unlmtdpotential.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}