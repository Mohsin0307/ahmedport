"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  image: string;
}

const services: ServiceCard[] = [
  {
    icon: "📢",
    title: "Sponsorship Proposal Writing & Design",
    description:
      "Crafted sponsorship proposals that highlight the heart of the event, its goals, and the incredible opportunities it offers to potential sponsors. Compelling storytelling that brings events to life.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
  },
  {
    icon: "📱",
    title: "Social Media Management",
    description:
      "Maintain a healthy social media presence and boost your ROI with the help of our digital experts. From simple to advanced, we have a service for every need.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80",
  },
  {
    icon: "📝",
    title: "Business Plans & Grants",
    description:
      "Strategic business plan development and grant writing with proven methodologies. Securing funding for diverse for-profit and non-profit organizations.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
  },
  {
    icon: "🎯",
    title: "Meta Ads",
    description:
      "Drive targeted traffic and maximize ROI with optimized Meta Ads, strategic audience targeting, compelling creatives, and data-driven campaign management.",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&q=80",
  },
  {
    icon: "✍️",
    title: "Content Creation & Design",
    description:
      "Engage your audience with high-quality content, including graphics, articles, and videos, designed to inform, inspire, and boost brand visibility.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80",
  },
  {
    icon: "🎬",
    title: "Video Editing",
    description:
      "Transform raw footage into polished, engaging videos with seamless transitions, stunning effects, professional cuts, and high-quality storytelling techniques.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80",
  },
];

/* ─── Marquee logos ─── */
const MARQUEE_ITEMS = [
  "Sponsorship Proposals",
  "Business Plans",
  "Grant Writing",
  "Social Media",
  "Content Creation",
  "Meta Ads",
  "Video Editing",
  "Brand Strategy",
];

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-idx"));
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set(prev).add(idx));
          }
        });
      },
      { threshold: 0.15 }
    );

    const cards = sectionRef.current?.querySelectorAll(".svc-card");
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{svcCSS}</style>
      <section id="services" className="svc-section" ref={sectionRef}>
        {/* Marquee banner */}
        <div className="svc-marquee">
          <div className="svc-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className="svc-marquee-item">
                {item} <span className="svc-marquee-sep">&#9670;</span>
              </span>
            ))}
          </div>
        </div>

        <div className="svc-container">
          {/* Header */}
          <div className="svc-header">
            <div className="svc-label">
              <span className="svc-label-line" />
              <span>Services</span>
            </div>
            <h2 className="svc-title">
              <span className="white">WRITER &amp;</span>{" "}
              <span className="orange">DESIGNER</span>
            </h2>
            <p className="svc-subtitle">
              I am Ahmed, a highly skilled professional with extensive expertise
              in crafting compelling proposals encompassing sponsorships,
              business plans, and grants with a 90%+ success rate in securing
              funding.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="svc-grid">
            {services.map((svc, i) => (
              <div
                key={i}
                className={`svc-card ${visibleCards.has(i) ? "visible" : ""}`}
                data-idx={i}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="svc-card-img">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="svc-card-img-overlay" />
                  <span className="svc-card-icon">{svc.icon}</span>
                </div>
                <div className="svc-card-body">
                  <h3 className="svc-card-title">{svc.title}</h3>
                  <p className="svc-card-desc">{svc.description}</p>
                  <a href="/services" className="svc-card-link">
                    Learn More
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const svcCSS = `
  .svc-section {
    position: relative;
    width: 100%;
    background: linear-gradient(180deg, #080808 0%, #0c0c0c 50%, #080808 100%);
    padding: 0 0 100px;
    font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
    overflow: hidden;
    z-index: 10;
  }

  /* ─── Marquee ─── */
  .svc-marquee {
    width: 100%;
    padding: 16px 0;
    background: rgba(232,126,4,0.06);
    border-top: 1px solid rgba(232,126,4,0.1);
    border-bottom: 1px solid rgba(232,126,4,0.1);
    overflow: hidden;
    margin-bottom: 80px;
  }

  .svc-marquee-track {
    display: flex;
    gap: 0;
    white-space: nowrap;
    animation: marqueeScroll 25s linear infinite;
    width: max-content;
  }

  .svc-marquee-item {
    font-size: 14px;
    font-weight: 700;
    color: rgba(255,255,255,0.4);
    text-transform: uppercase;
    letter-spacing: 3px;
    padding: 0 20px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  .svc-marquee-sep {
    color: #e87e04;
    font-size: 8px;
    vertical-align: middle;
    margin-left: 20px;
  }

  @keyframes marqueeScroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  /* ─── Container ─── */
  .svc-container {
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 48px;
  }

  /* ─── Header ─── */
  .svc-header {
    text-align: center;
    margin-bottom: 64px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .svc-label {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    font-weight: 700;
    color: #e87e04;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .svc-label-line {
    width: 40px; height: 2px;
    background: #e87e04;
  }

  .svc-title {
    font-size: 52px;
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -2px;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }
  .svc-title .white { color: #fff; }
  .svc-title .orange { color: #e87e04; }

  .svc-subtitle {
    font-size: 16px;
    line-height: 1.75;
    color: rgba(255,255,255,0.45);
    max-width: 600px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  /* ─── Grid ─── */
  .svc-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  /* ─── Card ─── */
  .svc-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 24px;
    overflow: hidden;
    transition: all 0.6s cubic-bezier(0.16,1,0.3,1);
    opacity: 0;
    transform: translateY(40px);
  }
  .svc-card.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .svc-card:hover {
    border-color: rgba(232,126,4,0.3);
    transform: translateY(-6px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(232,126,4,0.06);
  }

  .svc-card-img {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
  }
  .svc-card:hover .svc-card-img img {
    transform: scale(1.08);
  }
  .svc-card-img img {
    transition: transform 0.6s ease !important;
  }
  .svc-card-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%);
    z-index: 2;
  }
  .svc-card-icon {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 3;
    width: 44px; height: 44px;
    border-radius: 12px;
    background: rgba(0,0,0,0.5);
    border: 1px solid rgba(232,126,4,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    backdrop-filter: blur(10px);
  }

  .svc-card-body {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .svc-card-title {
    font-size: 18px;
    font-weight: 800;
    color: #fff;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.3px;
    margin: 0;
  }

  .svc-card-desc {
    font-size: 14px;
    line-height: 1.65;
    color: rgba(255,255,255,0.4);
    font-family: 'Plus Jakarta Sans', sans-serif;
    margin: 0;
  }

  .svc-card-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #e87e04;
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
    font-family: 'Plus Jakarta Sans', sans-serif;
    margin-top: 6px;
    transition: gap 0.3s ease;
  }
  .svc-card-link:hover {
    gap: 10px;
  }

  /* ─── Responsive ─── */
  @media (max-width: 1100px) {
    .svc-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; }
    .svc-title { font-size: 42px; }
  }

  @media (max-width: 700px) {
    .svc-grid { grid-template-columns: 1fr; gap: 20px; }
    .svc-container { padding: 0 20px; }
    .svc-title { font-size: 34px; }
    .svc-marquee { margin-bottom: 48px; }
  }

  @media (max-width: 480px) {
    .svc-title { font-size: 28px; }
    .svc-card-img { height: 160px; }
  }
`;

export default ServicesSection;
