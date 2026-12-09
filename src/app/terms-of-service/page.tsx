import React from 'react';
import Link from 'next/link';

export const metadata = {
  alternates: { canonical: '/terms-of-service' },
  openGraph: {
    type: 'website',
    siteName: 'Unlmtd Brands',
    url: '/terms-of-service',
    title: 'Terms of Service | Unlmtd Brands LLC',
    description: 'Terms of Service for Unlmtd Brands LLC',
  },
  title: 'Terms of Service | Unlmtd Brands LLC',
  description: 'Terms of Service for Unlmtd Brands LLC',
};

export default function TermsOfServicePage() {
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

        <h1 className="text-3xl md:text-4xl font-bold font-sans mb-2">Terms of Service</h1>
        <p className="text-sm text-muted-foreground font-sans mb-10">Effective Date: July 2026</p>

        <div className="space-y-8 font-sans text-sm md:text-base leading-relaxed text-foreground/90">

          <p>Welcome to the Unlmtd Brands LLC website.</p>
          <p>By accessing or using this website, you agree to these Terms of Service.</p>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Website Purpose</h2>
            <p>
              This website is provided for informational purposes regarding Unlmtd Brands LLC and its products, services, and projects.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, branding, designs, and other materials, is the property of Unlmtd Brands LLC unless otherwise stated and may not be copied, reproduced, or distributed without permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">No Warranty</h2>
            <p className="mb-3">
              The information on this website is provided &quot;as is&quot; without warranties of any kind, either express or implied.
            </p>
            <p>
              We make reasonable efforts to keep information accurate and up to date but do not guarantee the completeness or accuracy of all content.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Unlmtd Brands LLC shall not be liable for any damages arising from the use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for their content or practices.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Changes</h2>
            <p>
              We may modify these Terms of Service at any time by updating this page.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Governing Law</h2>
            <p>
              These Terms shall be governed by the laws of the United States and the applicable laws of the Commonwealth of Pennsylvania, without regard to conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="text-lg md:text-xl font-semibold mb-3">Contact</h2>
            <p>Questions regarding these Terms may be directed to:</p>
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
