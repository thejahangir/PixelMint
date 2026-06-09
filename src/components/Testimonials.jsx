import React from 'react';

function TestimonialCard({ quote, author, role }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div className="testimonial-card card-radial-glow" onMouseMove={handleMouseMove}>
      <p className="testimonial-quote">{quote}</p>
      <div className="testimonial-author">
        <div className="testimonial-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <div className="testimonial-meta">
          <h4>{author}</h4>
          <p>{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header text-center m-auto reveal reveal-up">
          <span className="section-tag">Client Reviews</span>
          <h2 className="section-title">Feedback from our <span>project partners.</span></h2>
        </div>

        <div className="testimonials-grid reveal reveal-up delay-200" style={{ marginTop: '4rem' }}>
          <TestimonialCard 
            quote="PixelMint Labs completely transformed our SaaS platform. Their UX audit and subsequent redesign did more for our revenue than three years of marketing."
            author="Marcus Vance"
            role="VP of Product at AuraFlow"
          />
          <TestimonialCard 
            quote="The AI experience strategy they designed for our checkout flow reduced cart abandonment by half. Truly future-focused experts."
            author="Evelyn Zhao"
            role="Founder at ZenMarket"
          />
          <TestimonialCard 
            quote="Their engineering speed is only matched by their eye for design. They act as a core strategy partner rather than a vendor."
            author="David K."
            role="CTO at OmniSync"
          />
        </div>
      </div>
    </section>
  );
}
