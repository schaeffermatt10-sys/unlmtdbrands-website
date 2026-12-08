import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Linear single-row footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + brand */}
          <Link href="/" className="flex items-center gap-0.5 group">
            <Image
              src="/assets/images/UnlmtdBrandsMascot-1782945207947.png"
              alt="Unlmtd Brands mascot logo"
              width={32}
              height={32}
              className="object-contain"
            />
            <Image
              src="/assets/images/UnlmtdBrandsType-1782945207950.png"
              alt="Unlmtd Brands wordmark"
              width={120}
              height={28}
              className="object-contain"
            />
          </Link>

          {/* Nav links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {[
                            { label: 'Privacy Policy', href: '/privacy-policy' },
              { label: 'Terms of Service', href: '/terms-of-service' },
            ]?.map((link) => (
              <Link
                key={link?.label}
                href={link?.href}
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-wide font-sans min-h-[44px] flex items-center"
              >
                {link?.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground font-sans tracking-wide whitespace-nowrap">
            © 2026 Unlmtd Brands LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}