import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import { siteUrl } from './site-url';
import '../styles/tailwind.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: 'Unlmtd Brands — Building Tools for Human Potential',
  description: 'Unlmtd Brands LLC develops software, digital products, and educational experiences that help people learn faster, perform better, and unlock their potential.',
  icons: {
    icon: [{ url: '/assets/images/UnlmtdBrandsMascot-1782945207947.png', type: 'image/png' }],
  },
  openGraph: {
    title: 'Unlmtd Brands — Human Potential',
    description: 'Independent software company building intentional tools for human potential.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
