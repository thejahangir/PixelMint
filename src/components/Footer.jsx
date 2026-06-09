import React from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

function SocialBtn({ href, ariaLabel, children }) {
  const ref = useMagnetic();
  return (
    <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" className="social-link magnetic" aria-label={ariaLabel}>
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#" className="logo" style={{ fontSize: '1.4rem' }}>
            PixelMint<span class="logo-dot"></span>
          </a>
          <p>A future-focused digital innovation studio combining design, strategy, custom code, and AI experiences.</p>
          <div className="footer-socials">
            <SocialBtn href="https://linkedin.com" ariaLabel="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </SocialBtn>
            <SocialBtn href="https://behance.net" ariaLabel="Behance">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 12a4 4 0 0 0-4-4H4v8h4a4 4 0 0 0 4-4z"></path>
                <path d="M18 10a3 3 0 0 0-3-3h-3v6h3a3 3 0 0 0 3-3z"></path>
                <line x1="14" y1="5" x2="19" y2="5"></line>
              </svg>
            </SocialBtn>
            <SocialBtn href="https://dribbble.com" ariaLabel="Dribbble">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.49-11.05 1-11.6 8.56"></path>
              </svg>
            </SocialBtn>
            <SocialBtn href="https://github.com" ariaLabel="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </SocialBtn>
          </div>
        </div>

        <div className="footer-column">
          <h4>Services</h4>
          <div className="footer-links">
            <a href="#services" className="footer-link">UX/UI Design</a>
            <a href="#services" className="footer-link">Web Development</a>
            <a href="#services" className="footer-link">UX Auditing</a>
            <a href="#services" className="footer-link">Strategic Consulting</a>
            <a href="#services" className="footer-link">AI Experiences</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Case Studies</h4>
          <div className="footer-links">
            <a href="#work" className="footer-link">AuraFlow Analytics</a>
            <a href="#work" className="footer-link">Apex Fintech Wallet</a>
            <a href="#work" className="footer-link">PulseHealth Triage</a>
            <a href="#work" className="footer-link">ZenMarket Checkout</a>
            <a href="#work" className="footer-link">OmniSync CRM System</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Studio</h4>
          <div className="footer-links">
            <a href="#why-us" className="footer-link">Capabilities</a>
            <a href="#process" className="footer-link">Our Process</a>
            <a href="#ai-innovation" className="footer-link">AI Studio</a>
            <a href="#insights" className="footer-link">Insights Blog</a>
            <a href="#contact" className="footer-link">Careers</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Legal</h4>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" class="footer-link">Terms of Service</a>
            <a href="#" class="footer-link">Accessibility Audit</a>
            <a href="#" class="footer-link">Security Protocols</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 PixelMint Labs. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Terms</a>
          <a href="#" className="footer-link">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
