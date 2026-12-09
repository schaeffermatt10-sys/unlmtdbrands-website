import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="hero site-wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Building for<br />human potential.</h1>
        <p>An independent company creating products and experiences that expand what&apos;s possible.</p>
        <a className="site-button" href="#work">
          Explore our work <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-orbit"><i /><i /><i /><i /><i /><i /></div>
        <Image src="/assets/brand/unlmtd-mascot.webp" alt="" width={640} height={970}
          sizes="(max-width: 680px) 115px, 205px" priority />
      </div>
    </section>
  );
}
