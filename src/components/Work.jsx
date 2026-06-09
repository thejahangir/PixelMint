import React, { useRef } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

function CaseCard({ tag, title, challenge, process, results, children }) {
  return (
    <div className="portfolio-card">
      <div className="portfolio-img-wrapper">
        <span className="portfolio-tag">{tag}</span>
        {children}
      </div>
      <div className="portfolio-content">
        <h3 className="portfolio-title">{title}</h3>
        <div className="portfolio-details">
          <div className="portfolio-detail-item">
            <div className="portfolio-detail-title">Challenge</div>
            <div className="portfolio-detail-value">{challenge}</div>
          </div>
          <div className="portfolio-detail-item">
            <div className="portfolio-detail-title">Process</div>
            <div className="portfolio-detail-value">{process}</div>
          </div>
          <div className="portfolio-detail-item">
            <div className="portfolio-detail-title">Results</div>
            <div className="portfolio-detail-value" dangerouslySetInnerHTML={{ __html: results }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const containerRef = useRef(null);
  const btnPrevRef = useMagnetic();
  const btnNextRef = useMagnetic();
  
  const dragInfo = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    velocity: 0,
    lastX: 0,
    lastTime: 0,
    animationId: null
  });

  const scroll = (direction) => {
    const container = containerRef.current;
    if (!container) return;
    const amount = 540; // Card width + gap
    container.scrollBy({ left: direction === 'prev' ? -amount : amount, behavior: 'smooth' });
  };

  const handleMouseDown = (e) => {
    const container = containerRef.current;
    if (!container) return;
    
    const drag = dragInfo.current;
    drag.isDown = true;
    container.classList.add('active');
    drag.startX = e.pageX - container.offsetLeft;
    drag.scrollLeft = container.scrollLeft;

    cancelAnimationFrame(drag.animationId);
    drag.velocity = 0;
    drag.lastX = e.pageX;
    drag.lastTime = performance.now();
  };

  const applyInertia = () => {
    const container = containerRef.current;
    if (!container) return;

    const drag = dragInfo.current;
    if (Math.abs(drag.velocity) < 0.05) return;

    const friction = 0.95;
    container.scrollLeft -= drag.velocity * 16;
    drag.velocity *= friction;

    drag.animationId = requestAnimationFrame(applyInertia);
  };

  const handleMouseUpOrLeave = () => {
    const container = containerRef.current;
    if (!container) return;

    const drag = dragInfo.current;
    drag.isDown = false;
    container.classList.remove('active');
    applyInertia();
  };

  const handleMouseMove = (e) => {
    const container = containerRef.current;
    const drag = dragInfo.current;
    if (!container || !drag.isDown) return;
    
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - drag.startX) * 1.5;
    container.scrollLeft = drag.scrollLeft - walk;

    const now = performance.now();
    const dt = now - drag.lastTime;
    if (dt > 0) {
      drag.velocity = (e.pageX - drag.lastX) / dt;
    }
    drag.lastX = e.pageX;
    drag.lastTime = now;
  };

  const handleTouchStart = () => {
    cancelAnimationFrame(dragInfo.current.animationId);
    dragInfo.current.velocity = 0;
  };

  return (
    <section className="section portfolio-section" id="work">
      <div className="portfolio-header reveal reveal-up">
        <div>
          <span className="section-tag">Case Studies</span>
          <h2 className="section-title" style={{ marginBottom: 0 }}>Featured <span>Work.</span></h2>
        </div>
        <div className="portfolio-controls">
          <button ref={btnPrevRef} className="portfolio-arrow magnetic" onClick={() => scroll('prev')} aria-label="Previous Project">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <button ref={btnNextRef} className="portfolio-arrow magnetic" onClick={() => scroll('next')} aria-label="Next Project">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="portfolio-container reveal reveal-up delay-200" 
        id="portfolio-container"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
      >
        {/* Project 1: SaaS */}
        <CaseCard 
          tag="SaaS / ANALYTICS"
          title="AuraFlow Performance Dashboard"
          challenge="Resolve cognitive overload across complex multi-tenant analytics widgets."
          process="Full UX audit, adaptive layout bento structures, and fluid modular design modules."
          results="<strong>+145%</strong> Session Engagement, <strong>-40%</strong> Churn on critical charts."
        >
          <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="520" height="300" fill="#070719"/>
            <circle cx="260" cy="150" r="120" stroke="rgba(24, 0, 173, 0.1)" strokeWidth="1.5"/>
            <path d="M50 250 C120 180, 200 220, 280 120 C360 20, 420 140, 470 70" stroke="url(#grad-project1)" strokeWidth="5" strokeLinecap="round"/>
            <circle cx="280" cy="120" r="8" fill="#fff" filter="drop-shadow(0 0 8px #EA229D)"/>
            <defs>
              <linearGradient id="grad-project1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1800AD" />
                <stop offset="100%" stopColor="#EA229D" />
              </linearGradient>
            </defs>
          </svg>
        </CaseCard>

        {/* Project 2: Fintech */}
        <CaseCard 
          tag="Fintech / CRYPTO"
          title="Apex Cross-Border Wallet"
          challenge="Minimize transfer friction and address user trust regarding network transaction latencies."
          process="Cognitive pacing models, conversational confirmation steps, and magnetic trigger mechanics."
          results="<strong>+220%</strong> Transaction volume, <strong>99.9%</strong> User Trust index."
        >
          <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="520" height="300" fill="#070719"/>
            <g transform="translate(160, 50)">
              <rect x="0" y="0" width="200" height="140" rx="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
              <circle cx="40" cy="40" r="16" fill="url(#grad-project2)"/>
              <rect x="70" y="30" width="90" height="10" rx="5" fill="rgba(255,255,255,0.1)"/>
              <rect x="70" y="48" width="60" height="6" rx="3" fill="rgba(255,255,255,0.05)"/>
              <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <circle cx="150" cy="100" r="4" fill="var(--color-accent)"/>
            </g>
            <defs>
              <linearGradient id="grad-project2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#EA229D" />
                <stop offset="100%" stopColor="#E3170A" />
              </linearGradient>
            </defs>
          </svg>
        </CaseCard>

        {/* Project 3: Healthcare */}
        <CaseCard 
          tag="Healthcare / TELEMEDICINE"
          title="PulseHealth Triage Client"
          challenge="Improve medical questionnaire response rates on emergency home devices."
          process="One-column screen limits, large accessible Sora layouts, and semantic audio hints."
          results="<strong>-35%</strong> Clinician processing loads, <strong>98%</strong> completion speed index."
        >
          <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="520" height="300" fill="#070719"/>
            <path d="M50 150 L120 150 L140 100 L160 210 L180 130 L200 170 L210 150 L470 150" stroke="var(--color-accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="160" cy="210" r="6" fill="#fff" />
          </svg>
        </CaseCard>

        {/* Project 4: E-Commerce */}
        <CaseCard 
          tag="E-Commerce / RETAIL"
          title="ZenMarket Checkout Optimisation"
          challenge="Address high check-out funnel drops occurring on mobile viewport payment screens."
          process="Biometric login links, field autofill models, and custom micro-feedback triggers."
          results="<strong>+85%</strong> mobile sales, <strong>$4.2M</strong> added ARR mapped directly."
        >
          <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="520" height="300" fill="#070719"/>
            <g transform="translate(185, 75)">
              <path d="M10 20 L30 20 L50 80 L120 80 L140 30 L40 30" stroke="url(#grad-project4)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="60" cy="110" r="12" fill="var(--color-primary)"/>
              <circle cx="110" cy="110" r="12" fill="var(--color-secondary)"/>
            </g>
            <defs>
              <linearGradient id="grad-project4" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1800AD" />
                <stop offset="50%" stopColor="#EA229D" />
                <stop offset="100%" stopColor="#E3170A" />
              </linearGradient>
            </defs>
          </svg>
        </CaseCard>

        {/* Project 5: Enterprise */}
        <CaseCard 
          tag="Enterprise / SAAS"
          title="OmniSync CRM Modernisation"
          challenge="Modernize legacy CRM system and speed up query processing times for managers."
          process="Core component audits, custom search grids, and automated cloud sync schedules."
          results="<strong>60%</strong> faster queries, <strong>1,200+</strong> manual team hours saved monthly."
        >
          <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="520" height="300" fill="#070719"/>
            <line x1="100" y1="50" x2="420" y2="250" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
            <line x1="100" y1="250" x2="420" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
            <rect x="90" y="40" width="20" height="20" fill="var(--color-primary)"/>
            <rect x="410" y="40" width="20" height="20" fill="var(--color-secondary)"/>
            <rect x="90" y="240" width="20" height="20" fill="var(--color-accent)"/>
            <rect x="410" y="240" width="20" height="20" fill="#fff"/>
            <circle cx="260" cy="150" r="24" fill="#03030c" stroke="url(#grad-project5)" strokeWidth="3"/>
            <defs>
              <linearGradient id="grad-project5" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1800AD" />
                <stop offset="100%" stopColor="#E3170A" />
              </linearGradient>
            </defs>
          </svg>
        </CaseCard>
      </div>
    </section>
  );
}
