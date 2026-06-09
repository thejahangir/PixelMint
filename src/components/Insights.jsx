import React from 'react';

function InsightCard({ tag, title, svgBgColor, pathD, circleParams }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div className="insight-card card-radial-glow" onMouseMove={handleMouseMove}>
      <div className="insight-media">
        <svg viewBox="0 0 200 120" fill="none">
          <rect width="200" height="120" fill={svgBgColor} />
          {circleParams && <circle {...circleParams} />}
          {pathD && <path d={pathD} stroke={circleParams ? 'none' : 'currentColor'} strokeWidth="2" strokeLinejoin="round" />}
        </svg>
      </div>
      <div className="insight-content">
        <div className="insight-meta">{tag}</div>
        <h3 className="insight-title">{title}</h3>
        <a href="#" className="insight-link">
          Read Article
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function Insights() {
  return (
    <section className="section" id="insights">
      <div className="container">
        <div className="section-header text-center m-auto reveal reveal-up">
          <span className="section-tag">Insights</span>
          <h2 className="section-title">Latest thinking on <span>design and tech.</span></h2>
        </div>

        <div className="insights-grid reveal reveal-up delay-200" style={{ marginTop: '4rem' }}>
          <InsightCard 
            tag="UX Trends / 2026"
            title="Spatial UI & Glass Components"
            svgBgColor="rgba(24,0,173,0.08)"
            circleParams={{ cx: 100, cy: 60, r: 30, stroke: 'var(--color-primary)', strokeDasharray: '4 4' }}
          />
          <InsightCard 
            tag="AI EXPERIENCE / 2026"
            title="Designing for Generative Data"
            svgBgColor="rgba(234,34,157,0.08)"
            pathD="M60 80 L100 40 L140 80"
          />
          <InsightCard 
            tag="CONVERSION / 2026"
            title="Impact of Micro-Animations"
            svgBgColor="rgba(227,23,10,0.08)"
            circleParams={{ cx: 100, cy: 60, r: 25, stroke: 'var(--color-accent)', strokeWidth: '1.5' }}
            pathD="" // dummy or small circle
          />
          <InsightCard 
            tag="PRODUCT / 2026"
            title="SaaS Architecture Guidelines"
            svgBgColor="rgba(255,255,255,0.03)"
            pathD="M70 40 L130 40 L130 80 L70 80 Z"
          />
        </div>
      </div>
    </section>
  );
}
