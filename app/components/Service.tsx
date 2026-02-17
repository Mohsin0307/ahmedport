"use client";

import React, { useEffect, useRef } from "react";

/* ─── Service Card Data ─── */
interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  gradient: string;
}

const services: ServiceCard[] = [
  {
    icon: "📢",
    title: "Sponsorship Proposal Writing",
    description:
      "Crafted sponsorship proposals that highlight the heart of the event, its goals, and the incredible opportunities it offers to potential sponsors. Compelling storytelling that brings events to life.",
    gradient: "linear-gradient(145deg, #0f1518 0%, #121518 50%, #101214 100%)",
  },
  {
    icon: "📱",
    title: "Social Media Management",
    description:
      "Maintain a healthy social media presence and boost your ROI with the help of our digital experts. From simple to advanced, we have a service for every need.",
    gradient: "linear-gradient(145deg, #1a1208 0%, #1c1510 50%, #141210 100%)",
  },
  {
    icon: "📝",
    title: "Business Plans & Grants",
    description:
      "Strategic business plan development and grant writing with proven methodologies. Securing funding for diverse for-profit and non-profit organizations.",
    gradient: "linear-gradient(145deg, #0e1210 0%, #101814 50%, #0e1210 100%)",
  },
  {
    icon: "🎯",
    title: "Meta Ads",
    description:
      "Drive targeted traffic and maximize ROI with optimized Meta Ads, strategic audience targeting, compelling creatives, and data-driven campaign management.",
    gradient: "linear-gradient(145deg, #14100a 0%, #181410 50%, #121010 100%)",
  },
  {
    icon: "✍️",
    title: "Content Creation & Design",
    description:
      "Engage your audience with high-quality content, including graphics, articles, and videos, designed to inform, inspire, and boost brand visibility.",
    gradient: "linear-gradient(145deg, #160e10 0%, #1a1014 50%, #140e10 100%)",
  },
  {
    icon: "🎬",
    title: "Video Editing",
    description:
      "Transform raw footage into polished, engaging videos with seamless transitions, stunning effects, professional cuts, and high-quality storytelling techniques.",
    gradient: "linear-gradient(145deg, #10100e 0%, #181610 50%, #12120e 100%)",
  },
];

const ServicesSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
          ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = "rgba(255, 255, 255, 0.012)";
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
      <style>{cssStyles}</style>
      <section id="services" className="services-section">
        <canvas ref={canvasRef} className="hex-canvas" />
        <div className="gradient-overlay" />
        <div className="bottom-glow" />

        <div className="services-layout">
          {/* ─── LEFT SIDE — STICKY ─── */}
          <div className="services-left">
            <div className="services-left-inner">
              <div className="section-label">
                <span className="label-line" />
                <span className="label-text">Services</span>
              </div>

              <h2 className="services-heading">
                <span className="white">WRITER AND</span>
                <br />
                <span className="orange">DESIGNER</span>
              </h2>

              <p className="services-subtext">
                Greetings, I am Ahmed, a highly skilled professional with
                extensive expertise in crafting compelling proposals encompassing
                sponsorships, business plans, and grants. I take immense pride
                in my track record, boasting a success rate of over 90% in
                securing funding for a diverse range of for-profit and
                non-profit organizations.
              </p>

              <p className="services-subtext">
                My approach is founded on unwavering principles of
                professionalism, effectiveness, credibility, and the cultivation
                of strong relationships.
              </p>

              <div className="services-stats">
                <div className="stat-item">
                  <span className="stat-number">90%+</span>
                  <span className="stat-label">Success Rate</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Projects Done</span>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <span className="stat-number">5+</span>
                  <span className="stat-label">Years Exp.</span>
                </div>
              </div>
            </div>
          </div>

          {/* ─── RIGHT SIDE — SCROLLABLE STACKING CARDS ─── */}
          <div className="services-right">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card-wrapper"
                style={
                  {
                    "--card-index": index,
                    "--sticky-top": `${100 + index * 40}px`,
                  } as React.CSSProperties
                }
              >
                <div
                  className="service-card"
                  style={{ background: service.gradient }}
                >
                  <div className="service-icon-wrapper">
                    <span className="service-icon">{service.icon}</span>
                  </div>
                  <div className="service-content">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

/* ─── All CSS ─── */
const cssStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&display=swap');

  /* ─── Services Section ─── */
  .services-section {
    position: relative;
    width: 100%;
    background: linear-gradient(160deg, #0a0a0a 0%, #111111 40%, #0d0d0d 100%);
    overflow: hidden;
    font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
  }

  .hex-canvas {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 1;
    pointer-events: none;
  }

  .gradient-overlay {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background:
      radial-gradient(ellipse at 70% 50%, rgba(232,126,4,0.07) 0%, transparent 60%),
      radial-gradient(ellipse at 20% 80%, rgba(180,60,0,0.05) 0%, transparent 50%);
    z-index: 2;
    pointer-events: none;
  }

  .bottom-glow {
    position: fixed;
    bottom: 0; left: 50%;
    transform: translateX(-50%);
    width: 80%; height: 2px;
    background: linear-gradient(90deg, transparent, rgba(232,126,4,0.3), transparent);
    z-index: 3;
  }

  /* ─── Layout: Side-by-Side ─── */
  .services-layout {
    position: relative;
    z-index: 10;
    max-width: 1320px;
    margin: 0 auto;
    display: flex;
    gap: 60px;
    padding: 0 48px;
  }

  /* ─── LEFT — STICKY ─── */
  .services-left {
    flex: 1;
    min-width: 0;
    max-width: 560px;
  }

  .services-left-inner {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 24px;
    height: 100vh;
    padding: 40px 0;
  }

  /* ─── Section Label ─── */
  .section-label {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .label-line {
    width: 40px;
    height: 2px;
    background: #e87e04;
    display: inline-block;
  }

  .label-text {
    color: #e87e04;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  /* ─── RIGHT — SCROLLABLE CARDS ─── */
  .services-right {
    flex: 1;
    min-width: 0;
    max-width: 500px;
    padding: 100px 0 60px;
  }

  /* ─── Stacking Card Wrappers ─── */
  .service-card-wrapper {
    position: sticky;
    top: var(--sticky-top, 100px);
    margin-bottom: 30px;
    z-index: calc(10 + var(--card-index, 0));
    transition: transform 0.1s ease;
  }

  .service-card {
    border-radius: 20px;
    border: 1px solid rgba(232,126,4,0.15);
    padding: 28px;
    display: flex;
    align-items: flex-start;
    gap: 20px;
    box-shadow:
      0 8px 32px rgba(0,0,0,0.4),
      0 0 0 1px rgba(255,255,255,0.03) inset;
    backdrop-filter: blur(12px);
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
  }

  .service-card:hover {
    border-color: rgba(232,126,4,0.35);
    box-shadow:
      0 12px 40px rgba(0,0,0,0.5),
      0 0 30px rgba(232,126,4,0.08),
      0 0 0 1px rgba(255,255,255,0.05) inset;
  }

  .service-icon-wrapper {
    flex-shrink: 0;
    width: 56px;
    height: 56px;
    border-radius: 16px;
    background: rgba(232,126,4,0.1);
    border: 1px solid rgba(232,126,4,0.15);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .service-icon {
    font-size: 26px;
    line-height: 1;
  }

  .service-content {
    flex: 1;
    min-width: 0;
  }

  .service-title {
    font-size: 20px;
    font-weight: 800;
    color: #ffffff;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.3px;
    margin-bottom: 8px;
    line-height: 1.2;
  }

  .service-desc {
    font-size: 14px;
    line-height: 1.65;
    color: rgba(255,255,255,0.5);
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 400;
  }

  /* ─── Heading ─── */
  .services-heading {
    font-size: 54px;
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -1.5px;
    font-family: 'Outfit', sans-serif;
    margin: 0;
  }

  .services-heading .white { color: #ffffff; }
  .services-heading .orange { color: #e87e04; }

  .services-subtext {
    font-size: 16px;
    line-height: 1.7;
    color: rgba(255,255,255,0.5);
    max-width: 460px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 400;
  }

  /* ─── Stats ─── */
  .services-stats {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-top: 4px;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .stat-number {
    font-size: 28px;
    font-weight: 800;
    color: #fff;
    font-family: 'Outfit', sans-serif;
    letter-spacing: -0.5px;
  }

  .stat-label {
    font-size: 12px;
    font-weight: 500;
    color: rgba(255,255,255,0.4);
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }

  .stat-divider {
    width: 1px;
    height: 40px;
    background: rgba(255,255,255,0.1);
  }

  /* ─── Animations ─── */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .services-left-inner {
    animation: fadeInUp 0.8s ease-out;
  }

  .services-right {
    animation: fadeInUp 0.8s ease-out 0.15s both;
  }

  /* ─── Responsive ─── */
  @media (max-width: 1100px) {
    .services-layout {
      gap: 40px;
      padding: 0 32px;
    }
    .services-heading {
      font-size: 44px;
    }
    .services-left { max-width: 480px; }
    .services-right { max-width: 420px; }
  }

  @media (max-width: 900px) {
    .services-layout {
      flex-direction: column;
      align-items: center;
      gap: 0;
      padding: 0 20px;
    }

    .services-left {
      max-width: 100%;
      width: 100%;
    }

    .services-left-inner {
      position: relative;
      top: auto;
      height: auto;
      min-height: 100vh;
      text-align: center;
      align-items: center;
    }

    .section-label {
      justify-content: center;
    }

    .services-heading {
      font-size: 40px;
    }

    .services-stats {
      justify-content: center;
    }

    .services-subtext {
      max-width: 100%;
    }

    .services-right {
      max-width: 540px;
      width: 100%;
      padding: 40px 0 80px;
    }

    .service-card-wrapper {
      --sticky-top: calc(20px + var(--card-index) * 30px) !important;
    }
  }

  @media (max-width: 600px) {
    .services-layout {
      padding: 0 16px;
    }

    .services-heading {
      font-size: 32px;
      line-height: 1.1;
    }

    .services-left-inner {
      gap: 18px;
      padding: 24px 0;
    }

    .services-subtext {
      font-size: 15px;
    }

    .services-stats {
      gap: 16px;
      flex-wrap: wrap;
    }

    .stat-number {
      font-size: 24px;
    }

    .service-card {
      padding: 20px;
      gap: 14px;
      flex-direction: column;
    }

    .service-title {
      font-size: 18px;
    }

    .service-desc {
      font-size: 13px;
    }

    .service-icon-wrapper {
      width: 48px;
      height: 48px;
    }

    .service-icon {
      font-size: 22px;
    }
  }

  @media (max-width: 400px) {
    .services-heading {
      font-size: 26px;
    }
  }
`;

export default ServicesSection;
