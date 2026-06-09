import React, { useEffect, useState, useRef } from 'react';

function CounterItem({ targetText, label }) {
  const [displayVal, setDisplayVal] = useState('0');
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const numberMatch = targetText.match(/\d+/);
    if (!numberMatch) {
      setDisplayVal(targetText);
      return;
    }
    const targetValue = parseInt(numberMatch[0], 10);
    const suffix = targetText.replace(numberMatch[0], '');
    const duration = 2000;
    
    let observer;
    let animId;

    const startCounting = () => {
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing: easeOutExpo
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentValue = Math.floor(ease * targetValue);

        setDisplayVal(`${currentValue}${suffix}`);

        if (progress < 1) {
          animId = requestAnimationFrame(updateCount);
        } else {
          setDisplayVal(targetText);
        }
      };

      animId = requestAnimationFrame(updateCount);
    };

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounting();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(el);

    return () => {
      if (observer) observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, [targetText]);

  return (
    <div className="stat-item" ref={elRef}>
      <div className="stat-number">{displayVal}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Trust() {
  return (
    <section className="section" style={{ paddingTop: 0, paddingBottom: '4rem' }}>
      <div className="container">
        <div className="stats-container reveal reveal-scale">
          <CounterItem targetText="10+" label="Years of Experience" />
          <CounterItem targetText="150+" label="Projects Delivered" />
          <CounterItem targetText="12+" label="Industries Served" />
          <CounterItem targetText="99%" label="Client Satisfaction" />
        </div>
      </div>
    </section>
  );
}
