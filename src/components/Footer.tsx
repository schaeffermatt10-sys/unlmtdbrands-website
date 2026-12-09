import Link from 'next/link';
import BrandLockup from './BrandLockup';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-wrap footer-inner">
        <BrandLockup />
        <p>© {new Date().getUTCFullYear()} Unlmtd Brands LLC.</p>
        <nav aria-label="Legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  );
}
