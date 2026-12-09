import Image from 'next/image';

const featuredBrand = {
  name: 'Mental Reps: For Athletes',
  category: 'Athletic Development',
  description: 'A simple system that helps athletes train with intention, build better habits, and improve faster.',
  href: 'https://mentalrepsforathletes.com',
};

const channels = [
  {
    theme: 'mindfull',
    name: 'MindFULL Athlete',
    category: 'Athlete Education',
    description: 'Helping athletes get out of their own way, develop greater self-awareness, and unlock more of their potential.',
    image: '/assets/brand/mindfull-athlete.webp',
    imageHeight: 560,
    href: 'https://www.youtube.com/@mindfullathlete',
  },
  {
    theme: 'freebeing',
    name: 'FREEBEING',
    category: 'Personal Growth',
    description: 'Exploring consciousness, self-discovery, and the limitless possibilities of human experience.',
    image: '/assets/brand/freebeing-wave.webp',
    imageHeight: 136,
    href: 'https://www.youtube.com/@FREEBEINGGG',
  },
];

function BrandLink({ href, name, children }: { href: string; name: string; children: string }) {
  return (
    <a className="brand-link" href={href} aria-label={`${children} — ${name}`}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function BrandsSection() {
  return (
    <section id="work" className="work site-wrap" aria-labelledby="work-title" tabIndex={-1}>
      <div className="work-heading">
        <h2 id="work-title">Our Work</h2>
        <p>Software &amp; educational media</p>
      </div>
      <article className="featured">
        <div className="featured-copy">
          <Image className="featured-mark" src="/assets/brand/mental-reps-mark.webp" alt="" width={48} height={48} />
          <p className="section-label">{featuredBrand.category}</p>
          <h3>Mental Reps<span className="sr-only">:</span><span className="featured-subtitle"> For Athletes</span></h3>
          <p className="brand-description">{featuredBrand.description}</p>
          <BrandLink href={featuredBrand.href} name={featuredBrand.name}>Explore the app</BrandLink>
        </div>
        <div className="featured-art">
          <div className="featured-track" aria-hidden="true" />
          <Image className="app-screen app-screen-session" src="/assets/brand/mental-reps-session.webp"
            alt="Mental Reps app screen with options for competition, training, and recovery"
            width={480} height={986} sizes="(max-width: 680px) 34vw, 245px" />
          <Image className="app-screen app-screen-rehearsal" src="/assets/brand/mental-reps-rehearsal.webp"
            alt="Mental Reps app screen with a timed visualization exercise"
            width={480} height={986} sizes="(max-width: 680px) 32vw, 225px" />
        </div>
      </article>
      <div className="channel-list">
        {channels.map((channel) => (
          <article key={channel.name} className={`channel channel-${channel.theme}`}>
            <div className="channel-art">
              <Image src={channel.image} alt="" width={560} height={channel.imageHeight}
                sizes="(max-width: 680px) 68vw, 380px" />
            </div>
            <div className="channel-copy">
              <p className="section-label">{channel.category}</p>
              <h3>{channel.name}</h3>
              <p className="brand-description">{channel.description}</p>
              <BrandLink href={channel.href} name={channel.name}>Explore the channel</BrandLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
