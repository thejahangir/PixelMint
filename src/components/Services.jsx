import React from 'react';

function BentoCard({ className, icon, title, desc, arrowText, children }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div className={`bento-card card-radial-glow ${className || ''}`} onMouseMove={handleMouseMove}>
      <div className="bento-card-header">
        <div className="bento-card-icon">{icon}</div>
        <h3 className="bento-card-title">{title}</h3>
        <p className="bento-card-desc">{desc}</p>
      </div>
      {children}
      <div className="bento-card-arrow">
        {arrowText}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header text-center m-auto reveal reveal-up">
          <span class="section-tag">Core Competencies</span>
          <h2 className="section-title">We craft award-winning digital solutions <span>tailored for growth.</span></h2>
          <p className="section-desc">Our multidimensional team builds at the intersections of technology, interface design, brand personality, and machine intelligence.</p>
        </div>

        <div className="bento-grid reveal reveal-up delay-200" style={{ marginTop: '4rem' }}>
          {/* Card 1: UX/UI Design (Span Row 2) */}
          <BentoCard 
            className="bento-row-2"
            title="UX/UI Design & Development"
            desc="Human-centered experiences that drive massive engagement. We combine rigorous cognitive research with beautiful interfaces to guide user decisions seamlessly."
            arrowText="Explore Design Capabilities"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
              </svg>
            }
          >
            <div className="bento-grid-visual network-nodes" style={{ height: '160px', opacity: 0.25 }}>
              <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="60" stroke="var(--color-secondary)" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="100" cy="100" r="40" stroke="var(--color-primary)" strokeWidth="1" />
                <path d="M60 100 L140 100 M100 60 L100 140" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <circle cx="100" cy="100" r="6" fill="var(--color-accent)" />
                <circle cx="60" cy="100" r="4" fill="#fff" />
                <circle cx="140" cy="100" r="4" fill="#fff" />
              </svg>
            </div>
          </BentoCard>

          {/* Card 2: Web Development (Span Column 2) */}
          <BentoCard 
            className="bento-span-2"
            title="Web Development"
            desc="Scalable, responsive, and blazing fast websites and applications. We write clean code, deploy performance-first structures, and guarantee robust integrations."
            arrowText="View Technologies"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            }
          >
            <div className="bento-grid-visual" style={{ bottom: '10px', right: '10px', width: '40%', height: '60%', opacity: 0.15, borderRadius: '12px', border: 'var(--glass-border)', background: '#03030c', fontFamily: 'monospace', fontSize: '0.6rem', padding: '0.75rem', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: '#27c93f' }}>$ npm run deploy</span>
              <span style={{ color: 'var(--text-secondary)' }}>✓ Optimized asset bundle (48kb)</span>
              <span style={{ color: 'var(--text-secondary)' }}>✓ SSR compilation successful</span>
              <span style={{ color: 'var(--color-secondary)' }}>✓ PixelMint Labs app live [100% stable]</span>
            </div>
          </BentoCard>

          {/* Card 3: UX Performance Audit */}
          <BentoCard 
            title="UX Performance Audit"
            desc="Data-driven UX improvements and conversion funnel optimization. We isolate drop-offs and streamline critical touchpoints."
            arrowText="Increase Conversions"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="22" y1="12" x2="18" y2="12"></line>
                <line x1="6" y1="12" x2="2" y2="12"></line>
                <line x1="12" y1="6" x2="12" y2="2"></line>
                <line x1="12" y1="22" x2="12" y2="18"></line>
              </svg>
            }
          />

          {/* Card 4: AI Experience Design (Span Row 2) */}
          <BentoCard 
            className="bento-row-2"
            title="AI Experience Design"
            desc="Designing intuitive AI-powered user experiences. We model conversational layouts, generative UI grids, and prompt structures that feel natural, fast, and human."
            arrowText="Explore AI Capabilities"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2a10 10 0 0 1 7.54 16.59c-.44.47-.69 1.11-.69 1.77a3 3 0 0 1-6 0c0-.66-.25-1.3-.69-1.77A10 10 0 0 1 12 2z"></path>
                <path d="M8 22h8"></path>
              </svg>
            }
          >
            <div className="bento-grid-visual" style={{ height: '180px', width: '100%', bottom: '40px', left: 0, opacity: 0.2 }}>
              <svg width="100%" height="100%" viewBox="0 0 200 120" fill="none">
                <rect x="20" y="10" width="160" height="80" rx="10" fill="none" stroke="#fff" strokeOpacity="0.1" />
                <path d="M40 35 L160 35" stroke="var(--color-primary)" strokeWidth="1.5" strokeDasharray="2 2" />
                <rect x="40" y="50" width="45" height="25" rx="5" fill="var(--color-secondary)" fillOpacity="0.2" stroke="var(--color-secondary)" strokeWidth="1" />
                <rect x="95" y="50" width="65" height="25" rx="5" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <circle cx="160" cy="35" r="4" fill="var(--color-accent)" />
              </svg>
            </div>
          </BentoCard>

          {/* Card 5: Strategic Consulting */}
          <BentoCard 
            title="Strategic Consulting"
            desc="High-growth technology strategy, product blueprints, and architecture advisory for businesses scaling digital efforts."
            arrowText="Consult With Partners"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                <path d="M12 6v6l4 2"></path>
              </svg>
            }
          />

          {/* Card 6: IT Services */}
          <BentoCard 
            title="IT Services"
            desc="Modern digital infrastructure, cloud architecture scaling, database synchronization, and ongoing structural maintenance."
            arrowText="Review Services"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}
