import React, { useState, useEffect, useRef } from 'react';

// Subcomponents for Mockup screens
function ConversationalScreen() {
  const [userVisible, setUserVisible] = useState(false);
  const [aiVisible, setAiVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setUserVisible(true), 1000);
    const t2 = setTimeout(() => setAiVisible(true), 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: '0.85rem' }}>
      <div style={{ color: 'var(--text-tertiary)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>STATUS: ONLINE</span>
        <span>LATENCY: 12ms</span>
      </div>
      <div style={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem 0' }}>
        <div style={{ alignSelf: 'flex-start', maxWidth: '80%', background: 'rgba(255,255,255,0.03)', border: 'var(--glass-border)', padding: '0.75rem 1rem', borderRadius: '4px 16px 16px 16px', color: 'var(--text-secondary)' }}>
          Hello, how can I assist you with your digital product strategy today?
        </div>
        <div style={{ alignSelf: 'flex-end', maxWidth: '80%', background: 'var(--grad-electric-magenta)', color: '#fff', padding: '0.75rem 1rem', borderRadius: '16px 16px 4px 16px', opacity: userVisible ? 1 : 0, transform: userVisible ? 'translateY(0)' : 'translateY(10px)', transition: 'all 0.5s ease' }}>
          Analyze conversion drops in our check-out flow.
        </div>
        <div style={{ alignSelf: 'flex-start', maxWidth: '80%', background: 'rgba(255,255,255,0.03)', border: 'var(--glass-border)', padding: '0.75rem 1rem', borderRadius: '4px 16px 16px 16px', color: 'var(--text-secondary)', opacity: aiVisible ? 1 : 0, transform: aiVisible ? 'translateY(0)' : 'translateY(10px)', transition: 'all 0.5s ease' }}>
          <span style={{ color: 'var(--color-secondary)', fontWeight: 'bold' }}>[AI Agent]</span> Running UX Performance Audit... Identified layout friction at credit card input (40% bounce increase). Suggesting autofill UI optimization.
        </div>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.02)', border: 'var(--glass-border)', borderRadius: '12px', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ color: 'var(--color-secondary)', animation: 'blink 1s infinite' }}>&gt;</span>
        <span style={{ color: 'var(--text-secondary)' }}>Optimizing layout fields...</span>
      </div>
    </div>
  );
}

function NeuralScreen() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight || 300;
    
    const nodes = [];
    const layerSizes = [4, 6, 5, 3];
    const layerX = [];
    const layerCount = layerSizes.length;

    // Generate positions
    for (let i = 0; i < layerCount; i++) {
      const x = 50 + (canvas.width - 100) * (i / (layerCount - 1));
      layerX.push(x);
      
      const size = layerSizes[i];
      const nodeLayer = [];
      for (let j = 0; j < size; j++) {
        nodeLayer.push({
          x: x,
          y: 40 + (canvas.height - 80) * (j / (size - 1 || 1)),
          pulse: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.05 + 0.02
        });
      }
      nodes.push(nodeLayer);
    }

    let time = 0;
    let animId;

    function drawNeural() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.05;
      
      // Connections
      for (let l = 0; l < layerCount - 1; l++) {
        const currentLayer = nodes[l];
        const nextLayer = nodes[l + 1];
        
        for (let n1 = 0; n1 < currentLayer.length; n1++) {
          for (let n2 = 0; n2 < nextLayer.length; n2++) {
            const node1 = currentLayer[n1];
            const node2 = nextLayer[n2];
            const signal = Math.sin(time - (node1.x * 0.02)) * 0.5 + 0.5;
            
            ctx.beginPath();
            ctx.moveTo(node1.x, node1.y);
            ctx.lineTo(node2.x, node2.y);
            ctx.strokeStyle = `rgba(234, 34, 157, ${0.05 + signal * 0.15})`;
            ctx.lineWidth = 1 + signal;
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (let l = 0; l < layerCount; l++) {
        for (let n = 0; n < nodes[l].length; n++) {
          const node = nodes[l][n];
          node.pulse += node.speed;
          const sizeMod = Math.sin(node.pulse) * 2;
          
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4 + sizeMod, 0, Math.PI * 2);
          ctx.fillStyle = l === 0 ? '#1800AD' : (l === layerCount - 1 ? '#E3170A' : '#EA229D');
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(drawNeural);
    }

    drawNeural();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div style={{ color: 'var(--text-tertiary)', fontFamily: 'monospace', fontSize: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
        AI PRODUCT DESIGN LAYER MATRIX
      </div>
      <div style={{ flexGrow: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', backgroundColor: 'rgba(3,3,12,0.8)', border: 'var(--glass-border)', padding: '1.5rem', borderRadius: '16px', backdropFilter: 'blur(8px)' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'var(--grad-magenta-orange)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Adaptive UI</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Real-time interface modification</div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
        <span>WEIGHTS: STABLE</span>
        <span>EPOCH: 4,012</span>
      </div>
    </div>
  );
}

function AutomationScreen() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  const steps = [
    { title: 'TRIGGER: Contact Submission', desc: 'Detected input payload parsing' },
    { title: 'ACTION: Match Persona Agent', desc: 'Vector DB routing & matching (SaaS, Healthcare)' },
    { title: 'OUTCOME: Offer Sheet Generated', desc: 'Dynamic document compilation & dispatch' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: '0.85rem' }}>
      <div style={{ color: 'var(--text-tertiary)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
        AUTOMATION RUNTIME ENVIRONMENT
      </div>
      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem', padding: '1rem 0' }}>
        {steps.map((step, idx) => {
          const isActive = idx === activeStep;
          return (
            <div 
              key={idx}
              style={{
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '0.75rem',
                borderRadius: '10px',
                background: isActive ? 'rgba(234, 34, 157, 0.05)' : 'rgba(255, 255, 255, 0.01)',
                borderColor: isActive ? 'rgba(234, 34, 157, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                opacity: isActive ? 1 : 0.4,
                transition: 'all 0.5s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <div 
                style={{ 
                  width: '10px', 
                  height: '10px', 
                  borderRadius: '50%', 
                  background: isActive ? '#EA229D' : 'rgba(255, 255, 255, 0.15)',
                  boxShadow: isActive ? '0 0 10px #EA229D' : 'none'
                }} 
              />
              <div>
                <div style={{ color: '#fff', fontWeight: 'bold' }}>{step.title}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{step.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ color: 'var(--text-secondary)' }}>WORKFLOW EXECUTED SECURELY</div>
    </div>
  );
}

function JourneysScreen() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div style={{ color: 'var(--text-tertiary)', fontFamily: 'monospace', fontSize: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
        AI-POWERED USER JOURNEY SIMULATION
      </div>
      <div style={{ flexGrow: 1, display: 'flex', justifyContent: 'space-around', alignItems: 'center', position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(24,0,173,0.2)', border: '1px solid var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: '#fff' }}>1</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>Aquire</span>
        </div>
        <div style={{ width: '50px', borderTop: '2px dashed rgba(255,255,255,0.1)', position: 'relative' }}>
          <div className="slide-dot-element" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-secondary)', position: 'absolute', top: '-5px', animation: 'slide-dot 2s infinite linear' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(234,34,157,0.2)', border: '1px solid var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: '#fff' }}>2</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>Personalize</span>
        </div>
        <div style={{ width: '50px', borderTop: '2px dashed rgba(255,255,255,0.1)', position: 'relative' }}>
          <div className="slide-dot-element" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-accent)', position: 'absolute', top: '-5px', animation: 'slide-dot 2s infinite linear', animationDelay: '1s' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(227,23,10,0.2)', border: '1px solid var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', color: '#fff' }}>3</div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>Convert</span>
        </div>
      </div>
      <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', textAlign: 'center', color: 'var(--color-secondary)' }}>
        94.8% RETENTION ACCURACY
      </div>
    </div>
  );
}

export default function AIVisualizer() {
  const [activeTab, setActiveTab] = useState('conversational');

  const renderScreen = () => {
    switch (activeTab) {
      case 'conversational':
        return <ConversationalScreen />;
      case 'product':
        return <NeuralScreen />;
      case 'automation':
        return <AutomationScreen />;
      case 'journeys':
        return <JourneysScreen />;
      default:
        return <ConversationalScreen />;
    }
  };

  return (
    <section className="section ai-section" id="ai-innovation">
      <div className="container">
        <div className="section-header reveal reveal-up">
          <span className="section-tag">AI Innovation Lab</span>
          <h2 className="section-title">Powering the next generation of <span>intelligent interfaces.</span></h2>
          <p className="section-desc">We leverage generative models, vector DB matching, and heuristics to build cognitive web systems.</p>
        </div>

        <div className="ai-grid">
          <div className="ai-list reveal reveal-left">
            <div className={`ai-item ${activeTab === 'conversational' ? 'active' : ''}`} onClick={() => setActiveTab('conversational')}>
              <div className="ai-item-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <div>
                <h3 className="ai-item-title">Conversational Interfaces</h3>
                <p className="ai-item-desc">Designing smooth prompt layers and typing agents that resolve user questions without friction.</p>
              </div>
            </div>

            <div className={`ai-item ${activeTab === 'product' ? 'active' : ''}`} onClick={() => setActiveTab('product')}>
              <div className="ai-item-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="9" y1="3" x2="9" y2="21"></line>
                  <line x1="15" y1="3" x2="15" y2="21"></line>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="3" y1="15" x2="21" y2="15"></line>
                </svg>
              </div>
              <div>
                <h3 className="ai-item-title">AI Product Design</h3>
                <p className="ai-item-desc">Custom modular dashboards that adapt components based on user session histories in real-time.</p>
              </div>
            </div>

            <div className={`ai-item ${activeTab === 'automation' ? 'active' : ''}`} onClick={() => setActiveTab('automation')}>
              <div className="ai-item-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <div>
                <h3 className="ai-item-title">Intelligent Automation</h3>
                <p className="ai-item-desc">Linking database events to trigger workflows, automate offers, and dispatch customer emails.</p>
              </div>
            </div>

            <div className={`ai-item ${activeTab === 'journeys' ? 'active' : ''}`} onClick={() => setActiveTab('journeys')}>
              <div className="ai-item-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <div>
                <h3 className="ai-item-title">AI-Powered User Journeys</h3>
                <p className="ai-item-desc">Deploying predictive navigation grids that anticipate user search intents, increasing checkout speed.</p>
              </div>
            </div>
          </div>

          <div className="ai-mockup-wrapper reveal reveal-right">
            <div className="ai-mockup">
              <div className="ai-mockup-header">
                <div className="mockup-dot"></div>
                <div class="mockup-dot"></div>
                <div class="mockup-dot"></div>
                <span style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: 'var(--text-tertiary)', marginLeft: '1rem' }}>pixelmint-ai-studio.terminal</span>
              </div>
              <div className="ai-mockup-body" id="ai-mockup-body" style={{ height: 'calc(100% - 50px)' }}>
                {renderScreen()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
