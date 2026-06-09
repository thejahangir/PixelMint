import React, { useState } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

export default function Contact() {
  const submitBtnRef = useMagnetic();
  const calRef = useMagnetic();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');
  const [selectedServices, setSelectedServices] = useState(new Set());
  
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [isLoading, setIsLoading] = useState(false);

  const toggleService = (service) => {
    const next = new Set(selectedServices);
    if (next.has(service)) {
      next.delete(service);
    } else {
      next.add(service);
    }
    setSelectedServices(next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: '', msg: '' });

    if (!name.trim() || !email.trim() || !details.trim()) {
      setStatus({ type: 'error', msg: 'Please fill out all required fields (*).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: 'error', msg: 'Please enter a valid email address.' });
      return;
    }

    setIsLoading(true);

    // Simulate sending API request
    setTimeout(() => {
      setIsLoading(false);
      setStatus({ 
        type: 'success', 
        msg: 'Thank you! Your discovery request was sent. We will respond within 24 hours.' 
      });
      
      // Reset form
      setName('');
      setEmail('');
      setCompany('');
      setDetails('');
      setSelectedServices(new Set());
    }, 2000);
  };

  const services = [
    { label: 'UX/UI Design', value: 'UX/UI Design' },
    { label: 'Web Development', value: 'Web Development' },
    { label: 'UX Audit', value: 'UX Performance Audit' },
    { label: 'Consulting', value: 'Strategic Consulting' },
    { label: 'AI Design', value: 'AI Experience Design' },
    { label: 'IT Services', value: 'IT Services' }
  ];

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-grid">
          {/* Information Column */}
          <div className="contact-info reveal reveal-left">
            <div>
              <span className="section-tag">Get in Touch</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1 }}>
                Let's Build<br />Something<br /><span>Exceptional.</span>
              </h2>
              <p className="section-desc" style={{ marginTop: '1.5rem' }}>
                Partner with PixelMint Labs. Tell us about your project challenges, and we will formulate a digital product blueprint.
              </p>
            </div>

            <div className="contact-direct">
              <div className="contact-method">
                <div className="contact-icon-wrapper">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-details">
                  <h4>Email Strategy Leads</h4>
                  <p>hello@pixelmintlabs.com</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon-wrapper" style={{ color: 'var(--color-primary)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="contact-details">
                  <h4>Innovation Studio</h4>
                  <p>San Francisco & London</p>
                </div>
              </div>
            </div>

            <div>
              <div ref={calRef} className="calendly-placeholder magnetic">
                <span className="calendly-badge">Calendly</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Schedule 15m Introduction Call &gt;</span>
              </div>
              
              <a href="https://wa.me/1234567890" className="whatsapp-cta" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ fill: '#25d366', stroke: 'none' }}>
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.177-1.356a9.927 9.927 0 0 0 4.832 1.252h.005c5.507 0 9.991-4.479 9.992-9.986.002-2.67-1.036-5.18-2.926-7.072A9.917 9.917 0 0 0 12.012 2zm5.72 14.102c-.313.882-1.528 1.623-2.102 1.696-.51.065-1.176.082-1.879-.142-.704-.224-1.2-.42-2.073-.801-3.723-1.626-6.126-5.385-6.312-5.632-.187-.247-1.523-2.025-1.523-3.864 0-1.838.966-2.744 1.311-3.111.346-.367.76-.458 1.013-.458.254 0 .508.002.73.013.23.011.536-.086.838.64.313.754 1.067 2.6 1.16 2.787.094.187.157.404.032.653-.125.25-.188.404-.377.62-.188.216-.395.48-.564.646-.188.185-.386.386-.167.759.219.373.974 1.603 2.087 2.592 1.43 1.272 2.632 1.666 3.007 1.853.376.187.595.156.814-.094.219-.25 1.127-1.309 1.43-1.758.303-.449.605-.373 1.013-.224.408.15 2.584 1.216 3.024 1.433.44.216.732.324.839.508.106.185.106 1.071-.207 1.953z"/>
                </svg>
                Connect on WhatsApp Direct
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-card reveal reveal-right">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  id="name" 
                  className="form-input" 
                  placeholder=" " 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
                <label htmlFor="name" className="form-label">Full Name *</label>
              </div>

              <div className="form-group">
                <input 
                  type="email" 
                  id="email" 
                  className="form-input" 
                  placeholder=" " 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
                <label htmlFor="email" className="form-label">Email Address *</label>
              </div>

              <div className="form-group">
                <input 
                  type="text" 
                  id="company" 
                  className="form-input" 
                  placeholder=" " 
                  value={company} 
                  onChange={(e) => setCompany(e.target.value)} 
                />
                <label htmlFor="company" className="form-label">Company Name</label>
              </div>

              <div>
                <span className="chip-label">Service Needed</span>
                <div className="chip-container">
                  {services.map((svc) => {
                    const active = selectedServices.has(svc.value);
                    return (
                      <button 
                        key={svc.value}
                        type="button" 
                        className={`service-chip ${active ? 'active' : ''}`}
                        onClick={() => toggleService(svc.value)}
                      >
                        {svc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <textarea 
                  id="details" 
                  className="form-input" 
                  rows="4" 
                  placeholder=" " 
                  value={details} 
                  onChange={(e) => setDetails(e.target.value)} 
                  required 
                  style={{ resize: 'none' }}
                />
                <label htmlFor="details" className="form-label">Project Details *</label>
              </div>

              <button 
                ref={submitBtnRef} 
                type="submit" 
                className="btn btn-primary magnetic" 
                style={{ width: '100%', marginTop: '1rem' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg className="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite', marginRight: '0.5rem' }}>
                      <line x1="12" y1="2" x2="12" y2="6"></line>
                      <line x1="12" y1="18" x2="12" y2="22"></line>
                      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                      <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                      <line x1="2" y1="12" x2="6" y2="12"></line>
                      <line x1="18" y1="12" x2="22" y2="12"></line>
                      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                    </svg>
                    Analyzing details...
                  </>
                ) : (
                  <span>Send Discovery Request</span>
                )}
              </button>

              {status.msg && (
                <div className={`form-status ${status.type}`}>
                  {status.msg}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
