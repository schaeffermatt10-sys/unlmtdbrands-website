import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import BrandsSection from './components/BrandsSection';
import MissionSection from './components/MissionSection';
import PhilosophySection from './components/PhilosophySection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  return (
    <main className="relative bg-background min-h-screen overflow-x-hidden">
      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Global vertical grid lines */}
      <div className="fixed inset-0 pointer-events-none z-0 grid-lines opacity-100" />

      <Header />
      <HeroSection />
      <BrandsSection />
      <MissionSection />
      <PhilosophySection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}