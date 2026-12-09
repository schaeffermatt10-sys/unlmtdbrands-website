import React from 'react';
import Link from 'next/link';

export const metadata = {
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    type: 'website',
    siteName: 'Unlmtd Brands',
    url: '/privacy-policy',
    title: 'Privacy Policy | Unlmtd Brands LLC',
    description: 'Privacy Policy for Unlmtd Brands LLC',
  },
  title: 'Privacy Policy | Unlmtd Brands LLC',
  description: 'Privacy Policy for Unlmtd Brands LLC',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-3xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-10 font-sans"
        >
          ← Back to Home
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold font-sans mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground font-sans mb-10">Effective Date: July 2026</p>

        <div className="space-y-8 font-sans text-sm md:text-base leading-relaxed text-foreground/90">

          <p>
            Unlmtd Brands LLC (&quot;Unlmtd Brands,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy.
          </p>
          <p>
            This Privacy Policy explains how information may be collected and used when you visit our website.
          </p>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Information We Collect</h2>
            <p className="mb-3">We may collect information that you voluntarily provide, including:</p>
            <ul className="list-disc list-inside space-y-1 text-foreground/80 mb-4">
              <li>Name</li>
              <li>Email address</li>
              <li>Any information you submit through our contact form or email</li>
            </ul>
            <p className="mb-3">We may also collect limited technical information automatically, such as:</p>
            <ul className="list-disc list-inside space-y-1 text-foreground/80">
              <li>Browser type</li>
              <li>Device information</li>
              <li>IP address</li>
              <li>Pages visited</li>
              <li>General website analytics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">How We Use Information</h2>
            <p className="mb-3">Information may be used to:</p>
            <ul className="list-disc list-inside space-y-1 text-foreground/80 mb-4">
              <li>Respond to inquiries</li>
              <li>Improve our website and products</li>
              <li>Monitor website performance</li>
              <li>Communicate with you if you request information</li>
            </ul>
            <p>We do not sell your personal information.</p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Cookies</h2>
            <p>
              Our website may use cookies or similar technologies to improve functionality and analyze website traffic.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Third-Party Services</h2>
            <p>
              We may use third-party services such as website hosting, analytics providers, or email services. These providers may process information in accordance with their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Data Security</h2>
            <p>
              We take reasonable measures to protect information submitted through our website. However, no method of electronic transmission or storage is completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">External Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Changes</h2>
            <p>
              This Privacy Policy may be updated from time to time. Changes become effective once posted on this page.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Contact</h2>
            <p>Questions regarding this Privacy Policy may be directed to:</p>
            <div className="mt-3 space-y-1 text-foreground/80">
              <p className="font-medium">Unlmtd Brands LLC</p>
              <p>
                Email:{' '}
                <a
                  href="mailto:hello@unlmtdpotential.com"
                  className="underline hover:text-foreground transition-colors duration-200"
                >
                  hello@unlmtdpotential.com
                </a>
              </p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
