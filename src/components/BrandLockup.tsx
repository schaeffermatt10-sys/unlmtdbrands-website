import Image from 'next/image';
import Link from 'next/link';

export default function BrandLockup() {
  return (
    <Link className="brand-lockup" href="/" aria-label="Unlmtd Brands home">
      <Image src="/assets/brand/unlmtd-mascot.webp" alt="" width={17} height={26} />
      <Image src="/assets/brand/unlmtd-wordmark.webp" alt="" width={128} height={15} />
    </Link>
  );
}
