import React, { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

const reviews = [
  {
    id: 1,
    name: 'Kavya Hegde',
    city: 'Belgaum, Karnataka',
    avatar: '👩',
    rating: 5,
    text: 'Ever since King Ice Cream launched here in October 2024, we haven\'t gone anywhere else! The Rabadi Kulfi is absolutely divine — you can taste real pure milk in every bite. No artificial aftertaste whatsoever!',
    flavour: 'Rabadi Kulfi',
  },
  {
    id: 2,
    name: 'Suresh Kulkarni',
    city: 'Pune, Maharashtra',
    avatar: '👨',
    rating: 5,
    text: 'Impressed that a brand this new — just launched in 2024 — already has such refined quality. The American Dry Nuts flavour is rich, creamy, and you can feel the difference of pure milk with no palm oil. Absolutely worth every rupee!',
    flavour: 'American Dry Nuts',
  },
  {
    id: 3,
    name: 'Ananya Nair',
    city: 'Kochi, Kerala',
    avatar: '👩‍🦱',
    rating: 5,
    text: 'King Ice Cream just arrived in Kerala and it\'s already our family\'s favourite! The Alphonso Mango is bursting with real fruit flavour. You can tell it\'s made from pure milk — so much richer than anything else available here.',
    flavour: 'Alphonso Mango',
  },
  {
    id: 4,
    name: 'Rahul Dessai',
    city: 'Panaji, Goa',
    avatar: '🧑',
    rating: 5,
    text: 'Goa now has a real premium ice cream experience thanks to King! The Tender Coconut flavour tastes like it was scooped fresh from a coconut on the beach. 120+ flavors and each one is a masterpiece. Backed by VRL — quality shows!',
    flavour: 'Tender Coconut',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(p => (p + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
      },
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section testimonials" ref={sectionRef}>
      <div className="container">
        <div className="testimonials__header reveal">
          <p className="section-label">Royal Reviews</p>
          <div className="gold-divider" style={{ margin: '20px auto' }} />
          <h2 className="display-title testimonials__heading">
            What Royalty <span className="text-gold">Says</span>
          </h2>
        </div>

        <div className="testimonials__layout reveal reveal-delay-1">
          {/* Main review */}
          <div className="testimonials__main">
            {reviews.map((r, i) => (
              <div
                key={r.id}
                className={`review-card glass-card ${i === active ? 'review-card--active' : ''}`}
              >
                <div className="review-quote">"</div>
                <p className="review-text">{r.text}</p>
                <div className="review-flavour">
                  🍨 {r.flavour}
                </div>
                <div className="review-stars">
                  {[...Array(r.rating)].map((_, j) => (
                    <span key={j} className="star--filled">★</span>
                  ))}
                </div>
                <div className="review-author">
                  <span className="author-avatar">{r.avatar}</span>
                  <div className="author-info">
                    <div className="author-name">{r.name}</div>
                    <div className="author-city">📍 {r.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar list */}
          <div className="testimonials__sidebar">
            {reviews.map((r, i) => (
              <button
                key={r.id}
                className={`review-thumb ${i === active ? 'review-thumb--active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="thumb-avatar">{r.avatar}</span>
                <div className="thumb-info">
                  <div className="thumb-name">{r.name}</div>
                  <div className="thumb-flavour">{r.flavour}</div>
                </div>
                <div className="thumb-stars">★ {r.rating}.0</div>
              </button>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div className="testimonials__stats reveal reveal-delay-2">
          {[
            { icon: '⭐', value: '4.9/5', label: 'Average Rating' },
            { icon: '🍨', value: '120+', label: 'Premium Flavours' },
            { icon: '🥛', value: '100%', label: 'Pure Milk · Zero Palm Oil' },
            { icon: '🗺️', value: '4 States', label: 'Karnataka · MH · Goa · Kerala' },
          ].map(stat => (
            <div key={stat.label} className="stat-block">
              <span className="stat-block-icon">{stat.icon}</span>
              <span className="stat-block-value">{stat.value}</span>
              <span className="stat-block-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
