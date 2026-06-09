import React, { useEffect, useRef } from 'react';

function TimelineStep({ className, stepNum, title, desc }) {
  return (
    <div className={`timeline-item ${className || ''}`}>
      <div className="timeline-dot"></div>
      <div className="timeline-card card-radial-glow">
        <span className="timeline-number">{stepNum}</span>
        <h3 className="timeline-title">{title}</h3>
        <p className="timeline-desc">{desc}</p>
      </div>
    </div>
  );
}

export default function Process() {
  const containerRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const progressLine = progressRef.current;
    if (!container || !progressLine) return;

    const updateTimeline = () => {
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const startOffset = windowHeight * 0.6;
      const scrollStart = rect.top - startOffset;
      const totalHeight = rect.height;
      
      let progress = 0;
      if (scrollStart < 0) {
        progress = Math.min(Math.abs(scrollStart) / totalHeight, 1);
      }
      
      progressLine.style.height = `${progress * 100}%`;

      const items = container.querySelectorAll('.timeline-item');
      items.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const triggerPoint = windowHeight * 0.65;
        
        if (itemRect.top < triggerPoint) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    };

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateTimeline();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    updateTimeline();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-header text-center m-auto reveal reveal-up">
          <span className="section-tag">How We Work</span>
          <h2 className="section-title">A modern delivery framework <span>built to scale.</span></h2>
          <p class="section-desc">Our streamlined agile delivery method takes ideas from raw discovery concepts to full cloud deployment.</p>
        </div>

        <div ref={containerRef} className="timeline-container" id="timeline-container">
          <div className="timeline-line"></div>
          <div ref={progressRef} className="timeline-progress" id="timeline-progress"></div>

          <TimelineStep stepNum="Phase 01" title="Discover" desc="We perform contextual audits, host alignment workshops, map out user personas, and analyze conversion drop-offs." className="reveal reveal-left" />
          <TimelineStep stepNum="Phase 02" title="Strategize" desc="We create product blueprints, map tech stack compatibility, configure security layers, and detail product roadmaps." className="reveal reveal-right" />
          <TimelineStep stepNum="Phase 03" title="Design" desc="We design premium wireframes, build high-fidelity interactive design systems, and model custom glassmorphic guidelines." className="reveal reveal-left" />
          <TimelineStep stepNum="Phase 04" title="Build" desc="We write clean, high-performance HTML/CSS/JS code, build responsive templates, and establish cloud DB queries." className="reveal reveal-right" />
          <TimelineStep stepNum="Phase 05" title="Optimize" desc="We run multivariate A/B testing, execute accessibility audits, verify SEO metrics, and maximize loading speeds." className="reveal reveal-left" />
          <TimelineStep stepNum="Phase 06" title="Scale" desc="We deploy to servers, execute continuous cloud optimizations, implement security patches, and support scaling growth." className="reveal reveal-right" />
        </div>
      </div>
    </section>
  );
}
