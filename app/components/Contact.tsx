"use client";

import React, { useState } from "react";

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:contact@ahmed.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <>
      <style>{contactStyles}</style>
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="contact-left">
            <div className="section-label">
              <span className="label-line" />
              <span className="label-text">Contact</span>
            </div>

            <h2 className="contact-heading">
              <span className="white">LET&apos;S WORK</span>
              <br />
              <span className="orange">TOGETHER</span>
            </h2>

            <p className="contact-subtext">
              Ready to take your project to the next level? Whether you need a
              compelling sponsorship proposal, a strategic business plan, or
              creative content — I&apos;m here to help you succeed.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-icon">&#9993;</div>
                <div>
                  <span className="contact-info-label">Email</span>
                  <span className="contact-info-value">contact@ahmed.com</span>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">&#127760;</div>
                <div>
                  <span className="contact-info-label">Upwork</span>
                  <span className="contact-info-value">Available for hire</span>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">&#128205;</div>
                <div>
                  <span className="contact-info-label">Response Time</span>
                  <span className="contact-info-value">Within 24 hours</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Service Needed</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Sponsorship Proposal">Sponsorship Proposal</option>
                  <option value="Business Plan">Business Plan</option>
                  <option value="Grant Writing">Grant Writing</option>
                  <option value="Social Media Management">Social Media Management</option>
                  <option value="Content Creation">Content Creation</option>
                  <option value="Video Editing">Video Editing</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                <span>Send Message</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

const contactStyles = `
  .contact-section {
    position: relative;
    width: 100%;
    background: linear-gradient(160deg, #0a0a0a 0%, #0d0d0d 50%, #0a0a0a 100%);
    padding: 100px 0;
    font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
    z-index: 10;
  }

  .contact-container {
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 48px;
    display: flex;
    gap: 80px;
    align-items: flex-start;
  }

  .contact-left {
    flex: 1;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .contact-heading {
    font-size: 48px;
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -1.5px;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }

  .contact-heading .white { color: #ffffff; }
  .contact-heading .orange { color: #e87e04; }

  .contact-subtext {
    font-size: 16px;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.5);
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 400;
  }

  .contact-info-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 8px;
  }

  .contact-info-item {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .contact-info-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: rgba(232, 126, 4, 0.1);
    border: 1px solid rgba(232, 126, 4, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  .contact-info-item > div {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .contact-info-label {
    font-size: 12px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.4);
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  .contact-info-value {
    font-size: 15px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.8);
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  /* ─── Form ─── */
  .contact-right {
    flex: 1;
    max-width: 560px;
  }

  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 24px;
    padding: 36px;
    backdrop-filter: blur(10px);
  }

  .form-row {
    display: flex;
    gap: 16px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }

  .form-group label {
    font-size: 13px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.6);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  .form-group input,
  .form-group textarea,
  .form-group select {
    width: 100%;
    padding: 14px 16px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    color: #ffffff;
    font-size: 15px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 500;
    outline: none;
    transition: border-color 0.3s ease;
  }

  .form-group input::placeholder,
  .form-group textarea::placeholder {
    color: rgba(255, 255, 255, 0.25);
  }

  .form-group input:focus,
  .form-group textarea:focus,
  .form-group select:focus {
    border-color: rgba(232, 126, 4, 0.5);
  }

  .form-group select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='rgba(255,255,255,0.4)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 16px center;
    padding-right: 40px;
  }

  .form-group select option {
    background: #1a1a1a;
    color: #ffffff;
  }

  .form-group textarea {
    resize: vertical;
    min-height: 120px;
  }

  .submit-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 16px 32px;
    background: linear-gradient(135deg, #e87e04, #c96800);
    color: #ffffff;
    font-size: 16px;
    font-weight: 700;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    font-family: 'Plus Jakarta Sans', sans-serif;
    letter-spacing: 0.3px;
    box-shadow: 0 4px 20px rgba(232, 126, 4, 0.3);
    transition: all 0.3s ease;
    width: 100%;
  }

  .submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(232, 126, 4, 0.45);
  }

  /* ─── Responsive ─── */
  @media (max-width: 900px) {
    .contact-container {
      flex-direction: column;
      align-items: center;
      gap: 48px;
      padding: 0 20px;
    }
    .contact-left {
      max-width: 100%;
      text-align: center;
      align-items: center;
    }
    .contact-right {
      max-width: 100%;
      width: 100%;
    }
    .contact-heading {
      font-size: 40px;
    }
    .contact-info-list {
      align-items: center;
    }
  }

  @media (max-width: 600px) {
    .contact-section {
      padding: 60px 0;
    }
    .contact-container {
      padding: 0 16px;
    }
    .contact-heading {
      font-size: 32px;
    }
    .form-row {
      flex-direction: column;
    }
    .contact-form {
      padding: 24px;
    }
  }
`;

export default ContactSection;
