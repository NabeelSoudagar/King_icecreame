import React, { useEffect, useRef } from 'react';
import './About.css';

const milestones = [
  { year: 'Oct 2024', event: 'King Ice Cream officially launched and inaugurated by MLA Asif (Raju) Sait in Belgaum, Karnataka.' },
  { year: 'Backing', event: 'Backed by Dr. Padmasree Vijay Sankeshwar, Chairman of VRL Logistics — a name synonymous with trust.' },
  { year: 'Expansion', event: 'Rapid expansion — now available across Karnataka, Maharashtra, Goa & Kerala.' },
  { year: 'Today', event: '120+ flavors made from pure milk, zero palm oil. India\'s fastest-growing premium ice cream brand.' },
];

const values = [
  {
    title: 'Real Ingredients',
    desc: 'Real fruits, nuts & pure cream — no artificial shortcuts. Always authentic.',
    svgPath: 'M24 8C15.2 8 8 15.2 8 24s7.2 16 16 16 16-7.2 16-16S32.8 8 24 8zm-2 22l-6-6 1.4-1.4 4.6 4.6 9.6-9.6L33 19l-11 11z',
  },
  {
    title: 'Royal Kulfis',
    desc: 'Handcrafted Rabadi Kulfi & Rajbhog Kulfi — slow-cooked to traditional perfection.',
    svgPath: 'M24 4L30 16H42L33 23.6L36.5 36L24 28.5L11.5 36L15 23.6L6 16H18L24 4z',
  },
  {
    title: 'Party Packs',
    desc: 'Special occasion packs & cakes for birthdays, weddings, and celebrations.',
    svgPath: 'M20 7h-3a2 2 0 00-2 2v9h-2a1 1 0 00-1 1v11a1 1 0 001 1h22a1 1 0 001-1V19a1 1 0 00-1-1h-2V9a2 2 0 00-2-2h-3V5a1 1 0 00-2 0v2h-6V5a1 1 0 00-2 0v2zm-1 4h10v7H19v-7z',
  },
  {
    title: 'Quick Delivery',
    desc: 'Order on Swiggy & Zomato for fresh delivery across Belgaum, Tilakwadi & more.',
    svgPath: 'M20 8H4v10h2a4 4 0 008 0h4a4 4 0 008 0h2v-4l-4-6h-4zM8 18a2 2 0 110 0zm16 0a2 2 0 110 0zM4 10h14v6H4v-6zm16 0h3l3 4.5V16h-6v-6z',
  },
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('revealed');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="about__header reveal">
          <p className="section-label">Our Legacy</p>
          <div className="gold-divider" style={{ margin: '20px auto' }} />
          <h2 className="display-title about__heading">
            The <span className="text-gold">King</span> Behind the Cream
          </h2>
        </div>

        {/* Main Grid */}
        <div className="about__grid">
          {/* Story Text */}
          <div className="about__story reveal">
            <p className="about__lead">
              King Ice Cream is produced by <strong>Vijaykant Dairy &amp; Food Products Ltd.</strong>, Belgaum —
              launched in early <strong>October 2024</strong> and officially inaugurated by <strong>MLA Asif (Raju) Sait</strong>.
              Since day one, the brand has grown at a remarkable pace.
            </p>
            <p className="about__body">
              Backed by <strong>Dr. Padmasree Vijay Sankeshwar</strong>, the visionary Chairman of VRL Logistics,
              King Ice Cream stands for uncompromising quality. Every scoop is crafted from <em>pure milk</em> —
              with absolutely <strong>no palm oil</strong> — ensuring a richer, cleaner, and healthier indulgence.
            </p>
            <p className="about__body">
              With <strong>120+ flavours</strong> spanning classic Indian kulfis, exotic international sundaes, and
              festive party packs, King Ice Cream now delights customers across
              <em> Karnataka, Maharashtra, Goa, and Kerala</em> — and expanding fast.
            </p>

            <div className="about__signature">
              <div className="signature-line">
                <span className="signature-text">— Vijaykant Dairy &amp; Food Products Ltd., Belgaum</span>
              </div>
              <div className="about__achievements">
                <div className="achievement">
                  <span className="achievement-icon">🥛</span>
                  <span>100% Pure Milk · Zero Palm Oil</span>
                </div>
                <div className="achievement">
                  <span className="achievement-icon">🍨</span>
                  <span>120+ Premium Flavours</span>
                </div>
                <div className="achievement">
                  <span className="achievement-icon">🗺️</span>
                  <span>Karnataka · Maharashtra · Goa · Kerala</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="about__visual reveal reveal-delay-1">
            <div className="about__crown-card glass-card">
              <div className="crown-image-wrap">
                <img
                  src="/legacy-hero.png"
                  alt="King Ice Cream — Premium Pure Milk Dessert"
                  className="crown-image"
                />
                <div className="crown-image-overlay" />
                <div className="crown-image-badge">
                  <span className="crown-badge-icon">👑</span>
                  <span className="crown-badge-text">Est. Oct 2024</span>
                </div>
              </div>
              <h3 className="display-title crown-title">
                Since <span className="text-gold">2024</span>
              </h3>
              <p className="crown-tagline">Karnataka's Fastest-Growing Ice Cream Brand</p>
            </div>

            {/* Timeline */}
            <div className="about__timeline">
              {milestones.map((m, i) => (
                <div key={m.year} className={`timeline-item reveal reveal-delay-${i + 1}`}>
                  <div className="timeline-year">{m.year}</div>
                  <div className="timeline-dot" />
                  <div className="timeline-event">{m.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="about__values">
          <h3 className="display-title about__values-title reveal">
            What We <span className="text-gold">Stand For</span>
          </h3>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={v.title} className={`value-card glass-card reveal reveal-delay-${i + 1}`}>
                <div className="value-icon">
                  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="32" height="32">
                    <path d={v.svgPath} fill="#E6C27A" fillOpacity="0.85" />
                  </svg>
                </div>
                <h4 className="value-title">{v.title}</h4>
                <p className="value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
