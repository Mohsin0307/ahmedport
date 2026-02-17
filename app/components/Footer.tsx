"use client";

import React from "react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{footerStyles}</style>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-brand">
              <h3 className="footer-logo">Ahmed</h3>
              <p className="footer-tagline">
                Writer &amp; Designer — Crafting compelling proposals and
                creative solutions with a 90%+ success rate in securing funding.
              </p>
            </div>

            <div className="footer-links-group">
              <div className="footer-col">
                <h4 className="footer-col-title">Services</h4>
                <ul className="footer-list">
                  <li><a href="#services">Sponsorship Proposals</a></li>
                  <li><a href="#services">Business Plans</a></li>
                  <li><a href="#services">Grant Writing</a></li>
                  <li><a href="#services">Social Media Management</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-col-title">Quick Links</h4>
                <ul className="footer-list">
                  <li><a href="#home">Home</a></li>
                  <li><a href="#services">Services</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-col-title">Connect</h4>
                <ul className="footer-list">
                  <li><a href="https://www.upwork.com" target="_blank" rel="noopener noreferrer">Upwork</a></li>
                  <li><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                  <li><a href="mailto:contact@ahmed.com">Email</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <p className="footer-copy">
              &copy; {currentYear} Ahmed. All rights reserved.
            </p>
            <p className="footer-credit">
              Designed &amp; Built with passion
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

const footerStyles = `
  .footer {
    position: relative;
    background: linear-gradient(180deg, #0a0a0a 0%, #050505 100%);
    border-top: 1px solid rgba(232, 126, 4, 0.15);
    font-family: 'Plus Jakarta Sans', 'Outfit', sans-serif;
    z-index: 10;
  }

  .footer-container {
    max-width: 1320px;
    margin: 0 auto;
    padding: 60px 48px 30px;
  }

  .footer-top {
    display: flex;
    justify-content: space-between;
    gap: 60px;
    flex-wrap: wrap;
  }

  .footer-brand {
    max-width: 320px;
  }

  .footer-logo {
    font-size: 28px;
    font-weight: 900;
    color: #e87e04;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.5px;
    margin: 0 0 12px 0;
  }

  .footer-tagline {
    font-size: 14px;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.45);
    margin: 0;
  }

  .footer-links-group {
    display: flex;
    gap: 60px;
    flex-wrap: wrap;
  }

  .footer-col-title {
    font-size: 14px;
    font-weight: 700;
    color: #ffffff;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin: 0 0 16px 0;
    font-family: 'Outfit', sans-serif;
  }

  .footer-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer-list a {
    color: rgba(255, 255, 255, 0.45);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: color 0.3s ease;
  }

  .footer-list a:hover {
    color: #e87e04;
  }

  .footer-divider {
    width: 100%;
    height: 1px;
    background: rgba(255, 255, 255, 0.08);
    margin: 40px 0 20px;
  }

  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .footer-copy, .footer-credit {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.3);
    margin: 0;
  }

  @media (max-width: 768px) {
    .footer-container {
      padding: 40px 20px 24px;
    }
    .footer-top {
      flex-direction: column;
      gap: 32px;
    }
    .footer-links-group {
      gap: 32px;
    }
    .footer-brand {
      max-width: 100%;
    }
    .footer-bottom {
      flex-direction: column;
      text-align: center;
    }
  }
`;

export default Footer;
