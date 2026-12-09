export default function ContactSection() {
  return (
    <section id="contact" className="contact site-wrap" aria-labelledby="contact-title" tabIndex={-1}>
      <div>
        <h2 id="contact-title">Let&apos;s connect.</h2>
        <p>For inquiries, collaborations, or just to say hello.</p>
      </div>
      <a className="contact-email" href="mailto:hello@unlmtdpotential.com">
        hello@unlmtdpotential.com <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
