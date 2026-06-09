import React from 'react';

function WhyCard({ icon, title, desc, highlightColor }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div className="why-card card-radial-glow" onMouseMove={handleMouseMove}>
      <div className="why-icon" style={{ color: highlightColor }}>
        {icon}
      </div>
      <h3 className="why-title">{title}</h3>
      <p className="why-desc">{desc}</p>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section className="section" id="why-us" style={{ background: 'rgba(14, 14, 35, 0.2)', borderTop: 'var(--glass-border)', borderBottom: 'var(--glass-border)' }}>
      <div className="container">
        <div className="section-header text-center m-auto reveal reveal-up">
          <span className="section-tag">Our Philosophy</span>
          <h2 className="section-title">Why innovators partner with <span>PixelMint Labs.</span></h2>
          <p className="section-desc">We bridge high-end engineering capabilities with custom UI/UX methodologies to drive absolute business outcomes.</p>
        </div>

        <div className="why-grid reveal reveal-up delay-200" style={{ marginTop: '4rem' }}>
          <WhyCard 
            highlightColor="var(--color-accent)"
            title="Human-Centered Design"
            desc="We start by listening. We build deep understanding of user behaviors, resolving design gaps and aligning interfaces with user intents."
            icon={
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            }
          />
          <WhyCard 
            highlightColor="var(--color-secondary)"
            title="AI-Driven Innovation"
            desc="We embed cognitive layers directly. Using advanced AI heuristics, we design custom dynamic layouts that adapt to user sessions in real-time."
            icon={
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                <circle cx="12" cy="12" r="4"></circle>
              </svg>
            }
          />
          <WhyCard 
            highlightColor="var(--color-primary)"
            title="Business-Focused Outcomes"
            desc="We measure success in key metrics. Growth strategy templates, conversion optimizations, and fast loads provide immediate bottom-line revenue gains."
            icon={
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            }
          />
          <WhyCard 
            highlightColor="var(--color-secondary)"
            title="End-to-End Product Delivery"
            desc="We go from wireframe concept to live scale deployment. We build security layers, connect cloud DBs, and manage infrastructure cycles completely."
            icon={
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}
