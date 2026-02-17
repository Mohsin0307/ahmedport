"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const SLIDER_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
    alt: "Business presentation",
    caption: "Sponsorship Proposals",
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    alt: "Digital marketing analytics",
    caption: "Social Media Growth",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    alt: "Team collaboration",
    caption: "Business Strategy",
  },
  {
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    alt: "Professional meeting",
    caption: "Grant Writing",
  },
];

const HeroSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
        setIsTransitioning(false);
      }, 500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Hexagon canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = (): void => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const drawHexagons = (): void => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const size = 30;
      const h = size * Math.sqrt(3);
      const cols = Math.ceil(canvas.width / (size * 3)) + 2;
      const rows = Math.ceil(canvas.height / h) + 2;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * size * 3 + (row % 2 === 1 ? size * 1.5 : 0);
          const y = row * h * 0.5;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i - Math.PI / 6;
            const hx = x + size * 0.9 * Math.cos(angle);
            const hy = y + size * 0.9 * Math.sin(angle);
            if (i === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = "rgba(255, 255, 255, 0.008)";
          ctx.fill();
        }
      }
    };

    resizeCanvas();
    drawHexagons();
    const handleResize = (): void => {
      resizeCanvas();
      drawHexagons();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <style>{heroCSS}</style>
      <section id="home" className="hero-main">
        <canvas ref={canvasRef} className="hero-hex-canvas" />

        {/* Animated gradient orbs */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />

        <div className="hero-grid">
          {/* LEFT */}
          <div className="hero-text-col">
            <div className="hero-badge-wrap animate-fade-up">
              <span className="hero-badge-dot" />
              <span>Available for Projects</span>
            </div>

            <h1 className="hero-title animate-fade-up delay-1">
              <span className="hero-title-white">SOCIAL MEDIA</span>
              <br />
              <span className="hero-title-white">MANAGEMENT </span>
              <span className="hero-title-orange">&amp;</span>
              <br />
              <span className="hero-title-orange">SPONSORSHIP</span>
              <br />
              <span className="hero-title-orange">PROPOSALS.</span>
            </h1>

            <p className="hero-desc animate-fade-up delay-2">
              Crafting compelling proposals &amp; managing social media that
              actually moves the needle for your business. 90%+ success rate in
              securing funding.
            </p>

            <div className="hero-btns animate-fade-up delay-3">
              <a href="#contact" className="hero-btn-primary">
                <span>Get in Touch</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a href="/services" className="hero-btn-secondary">
                View Services
              </a>
            </div>

            <div className="hero-stats animate-fade-up delay-4">
              <div className="hero-stat">
                <span className="hero-stat-num">90%+</span>
                <span className="hero-stat-lbl">Success Rate</span>
              </div>
              <div className="hero-stat-div" />
              <div className="hero-stat">
                <span className="hero-stat-num">50+</span>
                <span className="hero-stat-lbl">Projects Done</span>
              </div>
              <div className="hero-stat-div" />
              <div className="hero-stat">
                <span className="hero-stat-num">5+</span>
                <span className="hero-stat-lbl">Years Exp.</span>
              </div>
            </div>
          </div>

          {/* RIGHT — IMAGE SLIDER */}
          <div className="hero-slider-col animate-fade-up delay-2">
            <div className="hero-slider-card">
              <div className="hero-slider-glow" />
              <div className={`hero-slider-img-wrap ${isTransitioning ? "fading" : ""}`}>
                <Image
                  src={SLIDER_IMAGES[currentSlide].src}
                  alt={SLIDER_IMAGES[currentSlide].alt}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 500px"
                  priority={currentSlide === 0}
                />
                <div className="hero-slider-overlay" />
                <span className="hero-slider-caption">
                  {SLIDER_IMAGES[currentSlide].caption}
                </span>
              </div>

              {/* Dots */}
              <div className="hero-slider-dots">
                {SLIDER_IMAGES.map((_, i) => (
                  <button
                    key={i}
                    className={`hero-dot ${i === currentSlide ? "active" : ""}`}
                    onClick={() => setCurrentSlide(i)}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Floating badges */}
              <div className="hero-float-badge hero-float-1">
                <span className="hero-float-icon">&#9733;</span>
                <span>Top Rated</span>
              </div>
              <div className="hero-float-badge hero-float-2">
                <span className="hero-float-icon">&#128640;</span>
                <span>90%+ Win Rate</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll-indicator">
          <div className="hero-scroll-line" />
        </div>
      </section>
    </>
  );
};

const heroCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&display=swap');

  .hero-main {
    position: relative;
    width: 100%;
    min-height: 100vh;
    background: linear-gradient(160deg, #060606 0%, #0e0e0e 40%, #080808 100%);
    overflow: hidden;
    font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
    display: flex;
    align-items: center;
  }

  .hero-hex-canvas {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 1;
    pointer-events: none;
  }

  /* ─── Animated Orbs ─── */
  .hero-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    z-index: 2;
    pointer-events: none;
  }
  .hero-orb-1 {
    width: 500px; height: 500px;
    background: rgba(232,126,4,0.12);
    top: -10%; right: 10%;
    animation: orbFloat1 8s ease-in-out infinite;
  }
  .hero-orb-2 {
    width: 350px; height: 350px;
    background: rgba(180,60,0,0.1);
    bottom: 10%; left: -5%;
    animation: orbFloat2 10s ease-in-out infinite;
  }
  .hero-orb-3 {
    width: 200px; height: 200px;
    background: rgba(232,126,4,0.08);
    top: 50%; left: 40%;
    animation: orbFloat3 6s ease-in-out infinite;
  }

  @keyframes orbFloat1 {
    0%,100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(-40px,30px) scale(1.1); }
  }
  @keyframes orbFloat2 {
    0%,100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(30px,-20px) scale(1.05); }
  }
  @keyframes orbFloat3 {
    0%,100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(-20px,-30px) scale(0.95); }
  }

  /* ─── Grid ─── */
  .hero-grid {
    position: relative;
    z-index: 10;
    max-width: 1320px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 64px;
    padding: 100px 48px 80px;
    width: 100%;
  }

  /* ─── Left Column ─── */
  .hero-text-col {
    flex: 1;
    max-width: 580px;
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .hero-badge-wrap {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: rgba(232,126,4,0.08);
    border: 1px solid rgba(232,126,4,0.2);
    border-radius: 100px;
    padding: 8px 20px;
    width: fit-content;
    font-size: 13px;
    font-weight: 600;
    color: rgba(255,255,255,0.8);
    letter-spacing: 0.5px;
    text-transform: uppercase;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  .hero-badge-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #14a800;
    animation: dotPulse 2s ease-in-out infinite;
  }

  .hero-title {
    font-size: 60px;
    font-weight: 900;
    line-height: 1.02;
    letter-spacing: -2px;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }
  .hero-title-white { color: #fff; }
  .hero-title-orange { color: #e87e04; }

  .hero-desc {
    font-size: 17px;
    line-height: 1.75;
    color: rgba(255,255,255,0.5);
    max-width: 480px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  .hero-btns {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .hero-btn-primary {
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
  }
  .hero-btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 36px rgba(232,126,4,0.5);
  }

  .hero-btn-secondary {
    display: inline-flex;
    align-items: center;
    padding: 16px 34px;
    background: transparent;
    color: rgba(255,255,255,0.8);
    font-size: 15px;
    font-weight: 600;
    border-radius: 14px;
    text-decoration: none;
    border: 1px solid rgba(255,255,255,0.12);
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: all 0.3s ease;
  }
  .hero-btn-secondary:hover {
    border-color: rgba(232,126,4,0.4);
    color: #fff;
    background: rgba(232,126,4,0.06);
  }

  /* ─── Stats ─── */
  .hero-stats {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-top: 4px;
  }
  .hero-stat { display: flex; flex-direction: column; gap: 4px; }
  .hero-stat-num {
    font-size: 30px;
    font-weight: 800;
    color: #fff;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.5px;
  }
  .hero-stat-lbl {
    font-size: 12px;
    font-weight: 500;
    color: rgba(255,255,255,0.35);
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .hero-stat-div {
    width: 1px;
    height: 44px;
    background: rgba(255,255,255,0.08);
  }

  /* ─── Slider ─── */
  .hero-slider-col {
    flex-shrink: 0;
    position: relative;
  }

  .hero-slider-card {
    position: relative;
    width: 440px;
    height: 520px;
    border-radius: 28px;
    overflow: visible;
  }

  .hero-slider-glow {
    position: absolute;
    inset: -24px;
    border-radius: 36px;
    background: linear-gradient(145deg, rgba(232,126,4,0.15), rgba(180,60,0,0.08));
    filter: blur(30px);
    z-index: -1;
    animation: pulseGlow 4s ease-in-out infinite;
  }

  .hero-slider-img-wrap {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 28px;
    overflow: hidden;
    border: 1px solid rgba(232,126,4,0.2);
    transition: opacity 0.5s ease;
  }
  .hero-slider-img-wrap.fading {
    opacity: 0.3;
  }

  .hero-slider-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.8) 100%);
    z-index: 2;
  }

  .hero-slider-caption {
    position: absolute;
    bottom: 24px;
    left: 24px;
    z-index: 3;
    font-size: 18px;
    font-weight: 700;
    color: #fff;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.3px;
  }

  .hero-slider-dots {
    position: absolute;
    bottom: 24px;
    right: 24px;
    z-index: 5;
    display: flex;
    gap: 8px;
  }
  .hero-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    border: none;
    background: rgba(255,255,255,0.3);
    cursor: pointer;
    transition: all 0.3s ease;
    padding: 0;
  }
  .hero-dot.active {
    background: #e87e04;
    box-shadow: 0 0 10px rgba(232,126,4,0.5);
    transform: scale(1.2);
  }

  /* ─── Floating Badges ─── */
  .hero-float-badge {
    position: absolute;
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    background: rgba(20,20,20,0.9);
    border: 1px solid rgba(232,126,4,0.25);
    border-radius: 14px;
    backdrop-filter: blur(16px);
    font-size: 13px;
    font-weight: 600;
    color: rgba(255,255,255,0.85);
    font-family: 'Plus Jakarta Sans', sans-serif;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
  }
  .hero-float-icon { font-size: 16px; }
  .hero-float-1 {
    top: 30px; left: -30px;
    animation: floatBadge1 5s ease-in-out infinite;
  }
  .hero-float-2 {
    bottom: 70px; right: -20px;
    animation: floatBadge2 6s ease-in-out infinite;
  }

  @keyframes floatBadge1 {
    0%,100% { transform: translate(0,0); }
    50% { transform: translate(8px,-10px); }
  }
  @keyframes floatBadge2 {
    0%,100% { transform: translate(0,0); }
    50% { transform: translate(-8px,8px); }
  }

  /* ─── Scroll Indicator ─── */
  .hero-scroll-indicator {
    position: absolute;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    width: 2px;
    height: 40px;
    background: rgba(255,255,255,0.1);
    border-radius: 2px;
    overflow: hidden;
  }
  .hero-scroll-line {
    width: 100%;
    height: 50%;
    background: #e87e04;
    border-radius: 2px;
    animation: scrollLine 2s ease-in-out infinite;
  }

  @keyframes scrollLine {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(200%); }
  }

  /* ─── Animations ─── */
  @keyframes dotPulse {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.5; transform:scale(1.4); }
  }
  @keyframes pulseGlow {
    0%,100% { opacity:0.8; transform:scale(1); }
    50% { opacity:1; transform:scale(1.03); }
  }

  .animate-fade-up {
    opacity: 0;
    transform: translateY(30px);
    animation: fadeUp 0.8s ease forwards;
  }
  .delay-1 { animation-delay: 0.1s; }
  .delay-2 { animation-delay: 0.2s; }
  .delay-3 { animation-delay: 0.3s; }
  .delay-4 { animation-delay: 0.4s; }

  @keyframes fadeUp {
    to { opacity:1; transform:translateY(0); }
  }

  /* ─── Responsive ─── */
  @media (max-width: 1100px) {
    .hero-grid { gap: 40px; padding: 80px 32px 60px; }
    .hero-title { font-size: 48px; }
    .hero-slider-card { width: 380px; height: 460px; }
  }

  @media (max-width: 900px) {
    .hero-main { min-height: auto; }
    .hero-grid {
      flex-direction: column;
      text-align: center;
      align-items: center;
      padding: 100px 24px 60px;
      gap: 48px;
    }
    .hero-text-col {
      max-width: 100%;
      align-items: center;
    }
    .hero-title { font-size: 42px; }
    .hero-btns { justify-content: center; }
    .hero-stats { justify-content: center; }
    .hero-slider-card { width: 100%; max-width: 440px; height: 400px; }
    .hero-float-1 { left: 10px; top: 20px; }
    .hero-float-2 { right: 10px; bottom: 60px; }
  }

  @media (max-width: 600px) {
    .hero-grid { padding: 80px 16px 48px; gap: 36px; }
    .hero-title { font-size: 32px; letter-spacing: -1px; }
    .hero-desc { font-size: 15px; }
    .hero-btns { flex-direction: column; width: 100%; }
    .hero-btn-primary, .hero-btn-secondary { width: 100%; justify-content: center; }
    .hero-stats { gap: 16px; flex-wrap: wrap; }
    .hero-stat-num { font-size: 24px; }
    .hero-slider-card { height: 340px; }
    .hero-float-badge { font-size: 11px; padding: 8px 12px; }
  }

  @media (max-width: 400px) {
    .hero-title { font-size: 26px; }
  }
`;

export default HeroSection;
