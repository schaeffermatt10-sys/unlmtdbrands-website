import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import BrandsSection from './components/BrandsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <BrandsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
