import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { siteUrl } from './site-url';
import '../styles/tailwind.css';

const manrope = localFont({
  src: './fonts/manrope-latin.woff2',
  weight: '200 800',
  variable: '--font-manrope',
  display: 'swap',
});

const title = 'Unlmtd Brands | Building for Human Potential';
const description = "An independent company creating products and experiences that expand what's possible.";

export const viewport: Viewport = {
  themeColor: '#f4f3ee',
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    siteName: 'Unlmtd Brands',
    url: '/',
    title,
    description,
    images: [{ url: '/assets/brand/unlmtd-social.png', width: 1200, height: 630, alt: 'Unlmtd Brands mascot and wordmark' }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
