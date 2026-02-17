"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ─── Data ─── */
const PROCESS_STEPS = [
  { num: "01", title: "Discovery Call", desc: "We discuss your event, organization goals, target sponsors, and budget expectations." },
  { num: "02", title: "Research & Strategy", desc: "Deep dive into your industry, identify ideal sponsors, and craft a tailored strategy." },
  { num: "03", title: "Writing & Design", desc: "Create a visually stunning, compelling proposal document that tells your story." },
  { num: "04", title: "Review & Deliver", desc: "Final revisions based on your feedback, delivered in professional PDF format." },
];

const PORTFOLIO_ITEMS = [
  {
    title: "Tech Conference Sponsorship",
    category: "Sponsorship Proposal",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    result: "Secured $50K+ in sponsorships",
  },
  {
    title: "Non-Profit Fundraising Plan",
    category: "Grant Writing",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
    result: "100% funded within 3 months",
  },
  {
    title: "Startup Business Plan",
    category: "Business Plan",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
    result: "Attracted $200K seed funding",
  },
  {
    title: "Sports Event Sponsorship",
    category: "Sponsorship Proposal",
    image: "https://images.unsplash.com/photo-1461896836934-bd45ba03cdb2?w=600&q=80",
    result: "8 corporate sponsors signed",
  },
  {
    title: "Community Health Grant",
    category: "Grant Writing",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
    result: "Awarded $75K grant",
  },
  {
    title: "E-Commerce Growth Strategy",
    category: "Business Plan",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    result: "300% revenue increase plan",
  },
];

const TESTIMONIALS = [
  {
    text: "Ahmed's sponsorship proposal was exactly what we needed. Professional, compelling, and it got results fast.",
    name: "Sarah M.",
    role: "Event Director",
  },
  {
    text: "The business plan Ahmed created helped us secure seed funding. His strategic thinking is next level.",
    name: "James K.",
    role: "Startup Founder",
  },
  {
    text: "Outstanding grant writing skills. Ahmed delivered beyond our expectations and we got fully funded.",
    name: "Maria L.",
    role: "Non-Profit CEO",
  },
];

export default function ServicesPage() {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-section");
            if (id) setVisibleSections((prev) => new Set(prev).add(id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-section]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{pageCSS}</style>
      <Navbar />
      <main className="sp-main">
        {/* HERO BANNER */}
        <section className="sp-hero">
          <div className="sp-hero-bg">
            <Image
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1400&q=80"
              alt="Professional services"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
            <div className="sp-hero-overlay" />
          </div>
          <div className="sp-hero-content">
            <div className="sp-hero-badge">Sponsorship &amp; Business Services</div>
            <h1 className="sp-hero-title">
              Compelling Proposals That{" "}
              <span className="orange">Win Funding</span>
            </h1>
            <p className="sp-hero-desc">
              With a 90%+ success rate, I craft professional sponsorship
              proposals, business plans, and grant applications that secure the
              funding your organization deserves.
            </p>
            <div className="sp-hero-btns">
              <a href="#contact-cta" className="sp-btn-primary">
                Start Your Project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a href="#portfolio-section" className="sp-btn-outline">View Portfolio</a>
            </div>
          </div>
        </section>

        {/* SERVICES DETAIL */}
        <section className="sp-services" data-section="services" >
          <div className={`sp-container fade-section ${visibleSections.has("services") ? "visible" : ""}`}>
            <div className="sp-section-header">
              <span className="sp-label"><span className="sp-label-line" />What I Offer</span>
              <h2 className="sp-section-title">
                <span className="white">Professional</span>{" "}
                <span className="orange">Services</span>
              </h2>
            </div>

            <div className="sp-services-grid">
              <div className="sp-service-big">
                <div className="sp-service-big-img">
                  <Image
                    src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80"
                    alt="Sponsorship Proposal"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div className="sp-service-big-overlay" />
                </div>
                <div className="sp-service-big-content">
                  <span className="sp-service-tag">Featured Service</span>
                  <h3>Sponsorship Proposal Writing &amp; Design</h3>
                  <p>
                    Crafted sponsorship proposals that highlight the heart of the
                    event, its goals, and the incredible opportunities for
                    sponsors. Focus on telling a compelling story that brings the
                    event to life and engagingly shows its value. Each proposal
                    includes market analysis, sponsorship tiers, ROI projections,
                    and professional design.
                  </p>
                  <ul className="sp-feature-list">
                    <li>Custom sponsorship tier packages</li>
                    <li>Market &amp; audience analysis</li>
                    <li>ROI projections for sponsors</li>
                    <li>Professional PDF &amp; presentation design</li>
                    <li>Unlimited revisions until approval</li>
                  </ul>
                </div>
              </div>

              <div className="sp-service-small-grid">
                <div className="sp-service-small">
                  <div className="sp-service-small-icon">📋</div>
                  <h4>Business Plans</h4>
                  <p>Comprehensive business plans with financial projections, market analysis, and growth strategies that attract investors.</p>
                </div>
                <div className="sp-service-small">
                  <div className="sp-service-small-icon">🏆</div>
                  <h4>Grant Writing</h4>
                  <p>Expert grant applications for non-profits and organizations. Tailored narratives that align with funder priorities.</p>
                </div>
                <div className="sp-service-small">
                  <div className="sp-service-small-icon">📊</div>
                  <h4>Pitch Decks</h4>
                  <p>Visually stunning investor pitch decks that communicate your vision, traction, and market opportunity.</p>
                </div>
                <div className="sp-service-small">
                  <div className="sp-service-small-icon">🎨</div>
                  <h4>Document Design</h4>
                  <p>Professional document design and formatting that elevates your brand presence in every proposal.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="sp-process" data-section="process">
          <div className={`sp-container fade-section ${visibleSections.has("process") ? "visible" : ""}`}>
            <div className="sp-section-header">
              <span className="sp-label"><span className="sp-label-line" />How It Works</span>
              <h2 className="sp-section-title">
                <span className="white">My</span>{" "}
                <span className="orange">Process</span>
              </h2>
            </div>
            <div className="sp-process-grid">
              {PROCESS_STEPS.map((step, i) => (
                <div key={i} className="sp-process-card" style={{ transitionDelay: `${i * 0.15}s` }}>
                  <span className="sp-process-num">{step.num}</span>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                  {i < PROCESS_STEPS.length - 1 && <div className="sp-process-arrow">&#8594;</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio-section" className="sp-portfolio" data-section="portfolio">
          <div className={`sp-container fade-section ${visibleSections.has("portfolio") ? "visible" : ""}`}>
            <div className="sp-section-header">
              <span className="sp-label"><span className="sp-label-line" />Recent Work</span>
              <h2 className="sp-section-title">
                <span className="white">Featured</span>{" "}
                <span className="orange">Portfolio</span>
              </h2>
            </div>
            <div className="sp-portfolio-grid">
              {PORTFOLIO_ITEMS.map((item, i) => (
                <div key={i} className="sp-portfolio-card">
                  <div className="sp-portfolio-img">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div className="sp-portfolio-img-overlay" />
                    <span className="sp-portfolio-cat">{item.category}</span>
                  </div>
                  <div className="sp-portfolio-info">
                    <h4>{item.title}</h4>
                    <span className="sp-portfolio-result">{item.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="sp-testimonials" data-section="testimonials">
          <div className={`sp-container fade-section ${visibleSections.has("testimonials") ? "visible" : ""}`}>
            <div className="sp-section-header">
              <span className="sp-label"><span className="sp-label-line" />Testimonials</span>
              <h2 className="sp-section-title">
                <span className="white">Client</span>{" "}
                <span className="orange">Reviews</span>
              </h2>
            </div>
            <div className="sp-testimonial-slider">
              <div className="sp-testimonial-card">
                <div className="sp-testimonial-quote">&ldquo;</div>
                <p className="sp-testimonial-text">{TESTIMONIALS[activeTestimonial].text}</p>
                <div className="sp-testimonial-author">
                  <div className="sp-testimonial-avatar">
                    {TESTIMONIALS[activeTestimonial].name[0]}
                  </div>
                  <div>
                    <span className="sp-testimonial-name">{TESTIMONIALS[activeTestimonial].name}</span>
                    <span className="sp-testimonial-role">{TESTIMONIALS[activeTestimonial].role}</span>
                  </div>
                </div>
              </div>
              <div className="sp-testimonial-dots">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    className={`sp-tdot ${i === activeTestimonial ? "active" : ""}`}
                    onClick={() => setActiveTestimonial(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact-cta" className="sp-cta" data-section="cta">
          <div className={`sp-container fade-section ${visibleSections.has("cta") ? "visible" : ""}`}>
            <div className="sp-cta-box">
              <h2>Ready to Secure Your Funding?</h2>
              <p>
                Let&apos;s create a proposal that wins. Get in touch today and
                take the first step towards your goals.
              </p>
              <a href="/#contact" className="sp-btn-primary">
                Get Started Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const pageCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&display=swap');

  .sp-main {
    background: #060606;
    font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
    color: #fff;
  }

  .sp-container {
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 48px;
  }

  .orange { color: #e87e04; }
  .white { color: #fff; }

  .fade-section {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s cubic-bezier(0.16,1,0.3,1);
  }
  .fade-section.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* ─── Shared ─── */
  .sp-section-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    text-align: center;
    margin-bottom: 56px;
  }

  .sp-label {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    font-weight: 700;
    color: #e87e04;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .sp-label-line { width: 32px; height: 2px; background: #e87e04; }

  .sp-section-title {
    font-size: 44px;
    font-weight: 900;
    letter-spacing: -1.5px;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }

  .sp-btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 16px 34px;
    background: linear-gradient(135deg, #e87e04, #c96800);
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    border-radius: 14px;
    text-decoration: none;
    font-family: 'Plus Jakarta Sans', sans-serif;
    box-shadow: 0 4px 24px rgba(232,126,4,0.35);
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
  }
  .sp-btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 36px rgba(232,126,4,0.5);
  }

  .sp-btn-outline {
    display: inline-flex;
    align-items: center;
    padding: 16px 34px;
    background: transparent;
    color: rgba(255,255,255,0.85);
    font-size: 15px;
    font-weight: 600;
    border-radius: 14px;
    text-decoration: none;
    border: 1px solid rgba(255,255,255,0.15);
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: all 0.3s ease;
  }
  .sp-btn-outline:hover {
    border-color: rgba(232,126,4,0.4);
    background: rgba(232,126,4,0.06);
  }

  /* ─── Hero Banner ─── */
  .sp-hero {
    position: relative;
    min-height: 70vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .sp-hero-bg {
    position: absolute;
    inset: 0;
  }
  .sp-hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(6,6,6,0.6) 0%, rgba(6,6,6,0.85) 60%, #060606 100%);
  }
  .sp-hero-content {
    position: relative;
    z-index: 2;
    text-align: center;
    max-width: 720px;
    padding: 140px 24px 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
  .sp-hero-badge {
    display: inline-block;
    padding: 8px 20px;
    background: rgba(232,126,4,0.1);
    border: 1px solid rgba(232,126,4,0.25);
    border-radius: 100px;
    font-size: 13px;
    font-weight: 700;
    color: #e87e04;
    letter-spacing: 1px;
    text-transform: uppercase;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .sp-hero-title {
    font-size: 56px;
    font-weight: 900;
    line-height: 1.08;
    letter-spacing: -2px;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }
  .sp-hero-desc {
    font-size: 17px;
    line-height: 1.7;
    color: rgba(255,255,255,0.55);
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .sp-hero-btns {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 8px;
  }

  /* ─── Services Detail ─── */
  .sp-services {
    padding: 100px 0;
  }

  .sp-services-grid {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  .sp-service-big {
    display: flex;
    gap: 0;
    border-radius: 28px;
    overflow: hidden;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
  }
  .sp-service-big-img {
    position: relative;
    width: 45%;
    min-height: 400px;
    flex-shrink: 0;
  }
  .sp-service-big-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 60%, rgba(0,0,0,0.5) 100%);
  }
  .sp-service-big-content {
    padding: 48px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    justify-content: center;
  }
  .sp-service-tag {
    display: inline-block;
    padding: 6px 16px;
    background: rgba(232,126,4,0.1);
    border: 1px solid rgba(232,126,4,0.2);
    border-radius: 100px;
    font-size: 12px;
    font-weight: 700;
    color: #e87e04;
    text-transform: uppercase;
    letter-spacing: 1px;
    width: fit-content;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .sp-service-big-content h3 {
    font-size: 28px;
    font-weight: 900;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.5px;
    margin: 0;
  }
  .sp-service-big-content p {
    font-size: 15px;
    line-height: 1.7;
    color: rgba(255,255,255,0.5);
    font-family: 'Plus Jakarta Sans', sans-serif;
    margin: 0;
  }
  .sp-feature-list {
    list-style: none;
    padding: 0;
    margin: 8px 0 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .sp-feature-list li {
    font-size: 14px;
    color: rgba(255,255,255,0.6);
    font-family: 'Plus Jakarta Sans', sans-serif;
    padding-left: 20px;
    position: relative;
  }
  .sp-feature-list li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #e87e04;
  }

  .sp-service-small-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }
  .sp-service-small {
    padding: 32px 24px;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: all 0.3s ease;
  }
  .sp-service-small:hover {
    border-color: rgba(232,126,4,0.25);
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.3);
  }
  .sp-service-small-icon {
    font-size: 28px;
  }
  .sp-service-small h4 {
    font-size: 17px;
    font-weight: 800;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }
  .sp-service-small p {
    font-size: 13px;
    line-height: 1.6;
    color: rgba(255,255,255,0.4);
    font-family: 'Plus Jakarta Sans', sans-serif;
    margin: 0;
  }

  /* ─── Process ─── */
  .sp-process { padding: 100px 0; background: rgba(232,126,4,0.02); }
  .sp-process-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
  .sp-process-card {
    position: relative;
    padding: 32px 24px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .sp-process-num {
    font-size: 36px;
    font-weight: 900;
    color: rgba(232,126,4,0.3);
    font-family: 'Outfit', sans-serif;
  }
  .sp-process-card h4 {
    font-size: 18px;
    font-weight: 800;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }
  .sp-process-card p {
    font-size: 14px;
    line-height: 1.6;
    color: rgba(255,255,255,0.4);
    font-family: 'Plus Jakarta Sans', sans-serif;
    margin: 0;
  }
  .sp-process-arrow {
    display: none;
  }

  /* ─── Portfolio ─── */
  .sp-portfolio { padding: 100px 0; }
  .sp-portfolio-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .sp-portfolio-card {
    border-radius: 20px;
    overflow: hidden;
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    transition: all 0.3s ease;
  }
  .sp-portfolio-card:hover {
    border-color: rgba(232,126,4,0.3);
    transform: translateY(-4px);
    box-shadow: 0 16px 48px rgba(0,0,0,0.3);
  }
  .sp-portfolio-img {
    position: relative;
    width: 100%;
    height: 200px;
  }
  .sp-portfolio-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.6) 100%);
  }
  .sp-portfolio-cat {
    position: absolute;
    top: 14px;
    left: 14px;
    z-index: 2;
    padding: 5px 14px;
    background: rgba(0,0,0,0.6);
    border: 1px solid rgba(232,126,4,0.2);
    border-radius: 100px;
    font-size: 11px;
    font-weight: 700;
    color: #e87e04;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    backdrop-filter: blur(8px);
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .sp-portfolio-info {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sp-portfolio-info h4 {
    font-size: 17px;
    font-weight: 800;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }
  .sp-portfolio-result {
    font-size: 13px;
    color: #e87e04;
    font-weight: 600;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  /* ─── Testimonials ─── */
  .sp-testimonials { padding: 100px 0; background: rgba(232,126,4,0.02); }
  .sp-testimonial-slider {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
  }
  .sp-testimonial-card {
    max-width: 640px;
    text-align: center;
    padding: 48px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 28px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
  .sp-testimonial-quote {
    font-size: 56px;
    color: rgba(232,126,4,0.3);
    font-family: Georgia, serif;
    line-height: 0.8;
  }
  .sp-testimonial-text {
    font-size: 18px;
    line-height: 1.7;
    color: rgba(255,255,255,0.7);
    font-family: 'Plus Jakarta Sans', sans-serif;
    margin: 0;
  }
  .sp-testimonial-author {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .sp-testimonial-avatar {
    width: 44px; height: 44px;
    border-radius: 50%;
    background: linear-gradient(135deg, #e87e04, #c96800);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 800;
    color: #fff;
    font-family: 'Outfit', sans-serif;
  }
  .sp-testimonial-name {
    display: block;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    font-family: 'Outfit', sans-serif;
  }
  .sp-testimonial-role {
    display: block;
    font-size: 13px;
    color: rgba(255,255,255,0.4);
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .sp-testimonial-dots {
    display: flex;
    gap: 8px;
  }
  .sp-tdot {
    width: 10px; height: 10px;
    border-radius: 50%;
    border: none;
    background: rgba(255,255,255,0.2);
    cursor: pointer;
    transition: all 0.3s ease;
    padding: 0;
  }
  .sp-tdot.active {
    background: #e87e04;
    transform: scale(1.3);
    box-shadow: 0 0 10px rgba(232,126,4,0.4);
  }

  /* ─── CTA ─── */
  .sp-cta { padding: 100px 0; }
  .sp-cta-box {
    text-align: center;
    padding: 64px 48px;
    background: linear-gradient(145deg, rgba(232,126,4,0.08), rgba(180,60,0,0.04));
    border: 1px solid rgba(232,126,4,0.2);
    border-radius: 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }
  .sp-cta-box h2 {
    font-size: 36px;
    font-weight: 900;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -1px;
    margin: 0;
  }
  .sp-cta-box p {
    font-size: 16px;
    color: rgba(255,255,255,0.5);
    max-width: 500px;
    line-height: 1.7;
    font-family: 'Plus Jakarta Sans', sans-serif;
    margin: 0;
  }

  /* ─── Responsive ─── */
  @media (max-width: 1100px) {
    .sp-service-small-grid { grid-template-columns: repeat(2, 1fr); }
    .sp-process-grid { grid-template-columns: repeat(2, 1fr); }
    .sp-portfolio-grid { grid-template-columns: repeat(2, 1fr); }
    .sp-hero-title { font-size: 44px; }
  }

  @media (max-width: 768px) {
    .sp-container { padding: 0 20px; }
    .sp-service-big { flex-direction: column; }
    .sp-service-big-img { width: 100%; min-height: 250px; }
    .sp-service-big-content { padding: 32px 24px; }
    .sp-service-small-grid { grid-template-columns: 1fr; }
    .sp-process-grid { grid-template-columns: 1fr; }
    .sp-portfolio-grid { grid-template-columns: 1fr; }
    .sp-section-title { font-size: 32px; }
    .sp-hero-title { font-size: 34px; }
    .sp-hero-content { padding: 120px 16px 60px; }
    .sp-services, .sp-process, .sp-portfolio, .sp-testimonials, .sp-cta { padding: 60px 0; }
    .sp-cta-box { padding: 40px 24px; }
    .sp-cta-box h2 { font-size: 28px; }
    .sp-testimonial-card { padding: 32px 20px; }
    .sp-testimonial-text { font-size: 16px; }
  }

  @media (max-width: 480px) {
    .sp-hero-title { font-size: 28px; }
    .sp-hero-btns { flex-direction: column; width: 100%; }
    .sp-btn-primary, .sp-btn-outline { width: 100%; justify-content: center; text-align: center; }
  }
`;
