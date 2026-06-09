import React from 'react';
import HeroCanvas from './HeroCanvas';
import { useMagnetic } from '../hooks/useMagnetic';

export default function Hero() {
  const primaryCtaRef = useMagnetic();
  const secondaryCtaRef = useMagnetic();

  return (
    <section className="section hero-section" style={{ paddingTop: '12rem', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container relative z-10">
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2rem', alignItems: 'center' }}>
          <div className="reveal reveal-up">
            <span className="section-tag">Digital Innovation Studio</span>
            <h1 className="shimmer-text" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', margin: '1rem 0 2rem 0' }}>
              Designing Intelligent Digital Experiences for the Future
            </h1>
            <p className="section-desc" style={{ maxWidth: '580px', marginBottom: '2.5rem' }}>
              We help businesses transform ideas into high-performing digital products through UX strategy, AI experience design, premium web development, and technology consulting.
            </p>
            <div className="btn-group">
              <button ref={primaryCtaRef} className="btn btn-primary magnetic" onClick={() => window.location.href='#contact'}>
                <span>Book a Discovery Call</span>
              </button>
              <button ref={secondaryCtaRef} className="btn btn-secondary magnetic" onClick={() => window.location.href='#work'}>
                <span>View Our Work</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
          <div className="relative float-element" style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div className="hero-orb"></div>
            <HeroCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
