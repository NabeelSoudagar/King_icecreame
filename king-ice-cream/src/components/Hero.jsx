import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Hero.css';

const slides = [
  {
    id: 0,
    title: 'American',
    titleAccent: 'Dry Nuts',
    tagline: 'Rich. Creamy. Royal.',
    price: '₹120',
    badge: 'Bestseller',
    accentColor: '#E6C27A',
  },
  {
    id: 1,
    title: 'Dark Chocolate',
    titleAccent: 'Bliss',
    tagline: 'Indulgence in every bite.',
    price: '₹140',
    badge: 'Premium',
    accentColor: '#A3C9A8',
  },
  {
    id: 2,
    title: 'Fruit',
    titleAccent: 'Fusion',
    tagline: 'Fresh. Sweet. Vibrant.',
    price: '₹110',
    badge: 'New',
    accentColor: '#D9A066',
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const intervalRef = useRef(null);
  const videoRef = useRef(null);

  const goTo = useCallback((idx) => {
    if (transitioning || idx === current) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(idx);
      setTransitioning(false);
    }, 600);
  }, [transitioning, current]);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  // Auto-advance slide every 6 seconds
  useEffect(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => { next(); }, 6000);
    return () => {
      clearInterval(intervalRef.current);
    };
  }, [current]);

  // Auto-play video on mount
  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  }, []);

  const slide = slides[current];

  return (
    <section id="hero" className="hero">

      {/* ════════════════════════════════════
          RAW CINEMATIC VIDEO BACKGROUND
          ════════════════════════════════════ */}
      <div className="hero__video-wrap">
        <video
          ref={videoRef}
          className="hero__video"
          src="/ice_cream_scoop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoLoaded(true)}
        />
        {/* Very subtle vignette only for edge depth */}
        <div className="hero__video-vignette" />
      </div>



      {/* Scroll indicator - kept for navigation guidance */}
      <div className="scroll-indicator">
        <div className="scroll-wheel" />
        <span>Scroll</span>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="hero__fade" />
    </section>
  );
};

export default Hero;
