import React, { useEffect, useRef } from 'react';
import './Story.css';

/* ── Premium SVG Icons for each step ─────────────────── */
const DairyIcon = ({ color }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="22" stroke={color} strokeWidth="1" strokeOpacity="0.3"/>
    {/* Milk drop */}
    <path d="M24 10 C24 10 16 19 16 25 C16 29.4 19.6 33 24 33 C28.4 33 32 29.4 32 25 C32 19 24 10 24 10Z"
      fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5"/>
    {/* Shine */}
    <path d="M20 22 Q21 18 23 17" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4"/>
    {/* Wave detail */}
    <path d="M16 28 Q20 26 24 28 Q28 30 32 28" stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.5"/>
  </svg>
);

const NutsIcon = ({ color }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="22" stroke={color} strokeWidth="1" strokeOpacity="0.3"/>
    {/* Almond shape */}
    <ellipse cx="18" cy="26" rx="6" ry="9" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.2" transform="rotate(-15 18 26)"/>
    {/* Cashew shape */}
    <path d="M28 16 Q36 16 36 24 Q36 30 30 32 Q26 33 25 28 Q24 22 28 16Z"
      fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.2"/>
    {/* Line details */}
    <path d="M17 22 Q18 24 17 28" stroke={color} strokeWidth="0.8" fill="none" strokeOpacity="0.6"/>
    <path d="M28 19 Q31 22 30 28" stroke={color} strokeWidth="0.8" fill="none" strokeOpacity="0.6"/>
    {/* Small round nut */}
    <circle cx="22" cy="34" r="4" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1"/>
  </svg>
);

const FreezeIcon = ({ color }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="22" stroke={color} strokeWidth="1" strokeOpacity="0.3"/>
    {/* Snowflake center */}
    <circle cx="24" cy="24" r="3" fill={color} fillOpacity="0.7"/>
    {/* 6 arms */}
    <line x1="24" y1="10" x2="24" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="10" y1="24" x2="38" y2="24" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="13.7" y1="13.7" x2="34.3" y2="34.3" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="34.3" y1="13.7" x2="13.7" y2="34.3" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    {/* Arm tips */}
    <path d="M24 10 L21 14 M24 10 L27 14" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M24 38 L21 34 M24 38 L27 34" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M10 24 L14 21 M10 24 L14 27" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M38 24 L34 21 M38 24 L34 27" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const storySteps = [
  {
    id: 'cream',
    number: '01',
    label: 'The Cream',
    title: 'Pure Dairy Perfection',
    description: 'Produced by Vijaykant Dairy & Food Products Ltd., every King Ice Cream scoop starts with 100% pure milk — absolutely no palm oil, ever. Rich, velvety, and honest to the last drop.',
    accent: '#D9A066',
    align: 'left',
    image: '/story-dairy.png',
    imageAlt: 'Pure fresh cream being poured — the base of every King scoop',
    Icon: DairyIcon,
    stats: [
      { value: '100%', label: 'Pure Milk' },
      { value: 'Zero', label: 'Palm Oil' },
    ],
  },
  {
    id: 'mix',
    number: '02',
    label: 'The Mix',
    title: '120+ Flavours of Royalty',
    description: 'Launched in October 2024 and inaugurated by MLA Asif (Raju) Sait, King Ice Cream hit the market with 120+ flavours — from classic Indian kulfis to exotic international sundaes. Every flavour, a masterstroke.',
    accent: '#A3C9A8',
    align: 'right',
    image: '/story-goodness.png',
    imageAlt: 'Premium nuts, fruits and chocolate — handpicked ingredients',
    Icon: NutsIcon,
    stats: [
      { value: '120+', label: 'Flavours' },
      { value: 'Oct', label: 'Launched 2024' },
    ],
  },
  {
    id: 'freeze',
    number: '03',
    label: 'The Reach',
    title: 'A Royal Spread',
    description: 'Backed by Dr. Padmasree Vijay Sankeshwar — Chairman of VRL Logistics — King Ice Cream has expanded rapidly across Karnataka, Maharashtra, Goa, and Kerala, bringing premium frozen joy to every corner.',
    accent: '#5C8E9E',
    align: 'left',
    image: '/story-frozen.png',
    imageAlt: 'Ice crystals forming — frozen to perfection',
    Icon: FreezeIcon,
    stats: [
      { value: '4', label: 'States' },
      { value: 'VRL', label: 'Legacy Backed' },
    ],
  },
];

const Story = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="section story" ref={sectionRef}>
      <div className="container">

        {/* Header */}
        <div className="story__header reveal">
          <p className="section-label">Our Craft</p>
          <div className="gold-divider" style={{ margin: '20px auto' }} />
          <h2 className="display-title story__heading">
            The Art of <span className="text-gold">Royal Cream</span>
          </h2>
          <p className="story__subheading">
            From the finest dairy farm to your hands — a journey of three perfect steps.
          </p>
        </div>

        {/* Steps */}
        <div className="story__steps">
          {storySteps.map((step, i) => (
            <div
              key={step.id}
              className={`story__step reveal reveal-delay-${i + 1} ${step.align === 'right' ? 'story__step--reverse' : ''}`}
            >
              {/* Content Side */}
              <div className="step__content">
                {/* Step number watermark */}
                <div className="step__number" style={{ color: step.accent }}>
                  {step.number}
                </div>

                {/* Icon + Label row */}
                <div className="step__label-row">
                  <div className="step__icon-wrap" style={{ borderColor: `${step.accent}40`, background: `${step.accent}10` }}>
                    <step.Icon color={step.accent} />
                  </div>
                  <p className="section-label step__label">{step.label}</p>
                </div>

                <h3 className="display-title step__title">{step.title}</h3>
                <div className="gold-divider" style={{ background: `linear-gradient(90deg, ${step.accent}, transparent)` }} />
                <p className="step__desc">{step.description}</p>

                {/* Stats row */}
                <div className="step__stats">
                  {step.stats.map((s) => (
                    <div key={s.label} className="step__stat">
                      <span className="step__stat-value" style={{ color: step.accent }}>{s.value}</span>
                      <span className="step__stat-label">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Side — Real Photography */}
              <div className="step__visual">
                {/* Ambient orb */}
                <div className="visual__orb" style={{ background: `radial-gradient(circle, ${step.accent}20, transparent 65%)` }} />

                {/* Photography card */}
                <div className="visual__photo-card">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="visual__photo"
                  />
                  {/* Gradient overlay */}
                  <div className="visual__photo-overlay" style={{ background: `linear-gradient(to top, ${step.accent}30, transparent 60%)` }} />

                  {/* Caption tag */}
                  <div className="visual__tag" style={{ borderColor: `${step.accent}50`, color: step.accent }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <circle cx="6" cy="6" r="5" stroke={step.accent} strokeWidth="1"/>
                      <circle cx="6" cy="6" r="2" fill={step.accent}/>
                    </svg>
                    {step.label}
                  </div>

                  {/* Step number badge on image */}
                  <div className="visual__step-badge" style={{ background: `${step.accent}22`, borderColor: `${step.accent}40` }}>
                    <span style={{ color: step.accent, fontFamily: 'var(--font-display)', fontWeight: 700 }}>{step.number}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Story;
