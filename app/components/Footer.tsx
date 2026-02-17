"use client";

import React from "react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{footerCSS}</style>
      <footer className="ft">
        {/* Top CTA Strip */}
        <div className="ft-cta-strip">
          <div className="ft-cta-inner">
            <div className="ft-cta-text">
              <h3>Have a project in mind?</h3>
              <p>Let&apos;s create something extraordinary together.</p>
            </div>
            <a href="/#contact" className="ft-cta-btn">
              Get in Touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
          </div>
        </div>

        <div className="ft-main">
          <div className="ft-container">
            <div className="ft-grid">
              {/* Brand */}
              <div className="ft-brand">
                <div className="ft-logo">
                  <span className="ft-logo-icon">A</span>
                  <span className="ft-logo-text">Ahmed</span>
                </div>
                <p className="ft-brand-desc">
                  Writer &amp; Designer — Crafting compelling proposals and
                  creative solutions with a 90%+ success rate in securing
                  funding for organizations worldwide.
                </p>
                <div className="ft-social">
                  <a href="https://www.upwork.com" target="_blank" rel="noopener noreferrer" className="ft-social-link" aria-label="Upwork">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703 0 1.491-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z"/></svg>
                  </a>
                  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="ft-social-link" aria-label="LinkedIn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a href="mailto:contact@ahmed.com" className="ft-social-link" aria-label="Email">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </a>
                </div>
              </div>

              {/* Links */}
              <div className="ft-col">
                <h4>Services</h4>
                <ul>
                  <li><a href="/services">Sponsorship Proposals</a></li>
                  <li><a href="/services">Business Plans</a></li>
                  <li><a href="/services">Grant Writing</a></li>
                  <li><a href="/services">Pitch Decks</a></li>
                </ul>
              </div>

              <div className="ft-col">
                <h4>Company</h4>
                <ul>
                  <li><a href="/#home">Home</a></li>
                  <li><a href="/#services">Services</a></li>
                  <li><a href="/services">Portfolio</a></li>
                  <li><a href="/#contact">Contact</a></li>
                </ul>
              </div>

              <div className="ft-col">
                <h4>Get in Touch</h4>
                <ul>
                  <li className="ft-contact-item">
                    <span className="ft-contact-icon">&#9993;</span>
                    contact@ahmed.com
                  </li>
                  <li className="ft-contact-item">
                    <span className="ft-contact-icon">&#127760;</span>
                    Available on Upwork
                  </li>
                  <li className="ft-contact-item">
                    <span className="ft-contact-icon">&#9200;</span>
                    Response within 24h
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="ft-bottom">
          <div className="ft-container">
            <div className="ft-bottom-inner">
              <p>&copy; {currentYear} Ahmed. All rights reserved.</p>
              <p>Designed &amp; built with passion</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

const footerCSS = `
  .ft {
    position: relative;
    font-family: 'Plus Jakarta Sans', 'Outfit', sans-serif;
    z-index: 10;
  }

  .ft-container {
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 48px;
  }

  /* ─── CTA Strip ─── */
  .ft-cta-strip {
    background: linear-gradient(135deg, rgba(232,126,4,0.08), rgba(180,60,0,0.04));
    border-top: 1px solid rgba(232,126,4,0.15);
    border-bottom: 1px solid rgba(232,126,4,0.1);
    padding: 40px 0;
  }
  .ft-cta-inner {
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 48px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    flex-wrap: wrap;
  }
  .ft-cta-text h3 {
    font-size: 24px;
    font-weight: 900;
    color: #fff;
    font-family: 'Outfit', sans-serif;
    margin: 0 0 4px;
  }
  .ft-cta-text p {
    font-size: 14px;
    color: rgba(255,255,255,0.45);
    margin: 0;
  }
  .ft-cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 30px;
    background: linear-gradient(135deg, #e87e04, #c96800);
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    border-radius: 12px;
    text-decoration: none;
    box-shadow: 0 4px 20px rgba(232,126,4,0.3);
    transition: all 0.3s ease;
  }
  .ft-cta-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(232,126,4,0.45);
  }

  /* ─── Main Footer ─── */
  .ft-main {
    background: #050505;
    padding: 64px 0 40px;
  }

  .ft-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1fr;
    gap: 48px;
  }

  /* Brand */
  .ft-brand {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .ft-logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .ft-logo-icon {
    width: 40px; height: 40px;
    border-radius: 12px;
    background: linear-gradient(135deg, #e87e04, #c96800);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 900;
    color: #fff;
    font-family: 'Outfit', sans-serif;
  }
  .ft-logo-text {
    font-size: 22px;
    font-weight: 900;
    color: #fff;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.5px;
  }
  .ft-brand-desc {
    font-size: 14px;
    line-height: 1.7;
    color: rgba(255,255,255,0.35);
    margin: 0;
    max-width: 300px;
  }

  /* Social */
  .ft-social {
    display: flex;
    gap: 10px;
  }
  .ft-social-link {
    width: 40px; height: 40px;
    border-radius: 10px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(255,255,255,0.5);
    transition: all 0.3s ease;
    text-decoration: none;
  }
  .ft-social-link:hover {
    background: rgba(232,126,4,0.1);
    border-color: rgba(232,126,4,0.3);
    color: #e87e04;
    transform: translateY(-2px);
  }

  /* Columns */
  .ft-col h4 {
    font-size: 14px;
    font-weight: 700;
    color: #fff;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin: 0 0 20px;
    font-family: 'Outfit', sans-serif;
  }
  .ft-col ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ft-col a {
    color: rgba(255,255,255,0.4);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: all 0.3s ease;
  }
  .ft-col a:hover {
    color: #e87e04;
    padding-left: 4px;
  }
  .ft-contact-item {
    display: flex;
    align-items: center;
    gap: 8px;
    color: rgba(255,255,255,0.4);
    font-size: 14px;
  }
  .ft-contact-icon {
    font-size: 14px;
  }

  /* Bottom */
  .ft-bottom {
    background: #030303;
    padding: 20px 0;
    border-top: 1px solid rgba(255,255,255,0.05);
  }
  .ft-bottom-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }
  .ft-bottom-inner p {
    font-size: 13px;
    color: rgba(255,255,255,0.25);
    margin: 0;
  }

  /* ─── Responsive ─── */
  @media (max-width: 900px) {
    .ft-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
    .ft-container { padding: 0 24px; }
    .ft-cta-inner { flex-direction: column; text-align: center; padding: 0 24px; }
  }
  @media (max-width: 600px) {
    .ft-grid { grid-template-columns: 1fr; gap: 32px; }
    .ft-brand { align-items: center; text-align: center; }
    .ft-brand-desc { max-width: 100%; }
    .ft-social { justify-content: center; }
    .ft-bottom-inner { flex-direction: column; text-align: center; }
    .ft-col { text-align: center; }
    .ft-col a:hover { padding-left: 0; }
    .ft-contact-item { justify-content: center; }
  }
`;

export default Footer;
