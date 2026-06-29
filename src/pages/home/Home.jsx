import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Award, Palette, ShieldCheck, Truck, Phone, Star, ArrowRight, Zap, CheckCircle2, MapPin } from "lucide-react";
import door1 from "../../assets/door1.png";
import door2 from "../../assets/door2.png";
import door3 from "../../assets/door3.png";
import door5 from "../../assets/door5.png";

const features = [
  { icon: <Award className="w-8 h-8" />, title: "Premium Quality", desc: "Handcrafted with the finest materials for lasting durability" },
  { icon: <Palette className="w-8 h-8" />, title: "Custom Designs", desc: "Tailored to match your architectural vision perfectly" },
  { icon: <ShieldCheck className="w-8 h-8" />, title: "10-Year Warranty", desc: "Complete peace of mind with our comprehensive warranty" },
  { icon: <Truck className="w-8 h-8" />, title: "Free Installation", desc: "Professional installation included with every purchase" },
];

const processSteps = [
  { step: "01", title: "Consultation", desc: "We discuss your vision, requirements, and space to find the perfect match." },
  { step: "02", title: "Design & Craft", desc: "Our artisans handcraft your door with precision using premium materials." },
  { step: "03", title: "Quality Check", desc: "Rigorous 20-point inspection ensures flawless finish and durability." },
  { step: "04", title: "Installation", desc: "White-glove delivery and expert installation at your convenience." }
];

const statsData = [
  { number: 15000, suffix: "+", label: "Doors Delivered" },
  { number: 98, suffix: "%", label: "Happy Customers" },
  { number: 20, suffix: "+", label: "Years Experience" },
  { number: 500, suffix: "+", label: "Designs Available" },
];

const CountUp = ({ end, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        let start = 0;
        const duration = 2000;
        const incrementTime = 30; // ms
        const steps = duration / incrementTime;
        const increment = end / steps;

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            clearInterval(timer);
            setCount(end);
          } else {
            setCount(Math.ceil(start));
          }
        }, incrementTime);
      }
    }, { threshold: 0.5 });
    
    if (ref.current) observer.observe(ref.current);
    
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [end, hasAnimated]);

  const displayCount = count >= 1000 ? (count / 1000).toFixed(0) + 'K' : count;

  return <span ref={ref}>{displayCount}{suffix}</span>;
}

export default function Home() {
  return (
    <>
      <style>{`
        /* ==================== HERO ==================== */
        .hero {
          min-height: calc(100vh - 72px);
          display: flex;
          align-items: center;
          padding: 4rem clamp(1.5rem, 5vw, 4rem);
          background: linear-gradient(135deg, #fafaf8 0%, #f5f0e8 50%, #fafaf8 100%);
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: -200px;
          right: -200px;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.08) 0%, transparent 70%);
          border-radius: 50%;
        }

        .hero-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          width: 100%;
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(201, 168, 76, 0.1);
          border: 1px solid rgba(201, 168, 76, 0.2);
          border-radius: 50px;
          padding: 8px 18px;
          margin-bottom: 24px;
          animation: fadeInUp 0.5s ease forwards;
        }

        .hero-badge span {
          font-size: 13px;
          color: #a88832;
          font-weight: 600;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .hero-title {
          font-family: 'Poppins', serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          color: #1a1a2e;
          line-height: 1.15;
          margin-bottom: 20px;
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: 0.1s;
          opacity: 0;
        }

        .hero-title .highlight {
          color: #c9a84c;
          position: relative;
          display: inline-block;
        }

        .hero-desc {
          font-size: 17px;
          color: #6b7280;
          line-height: 1.7;
          margin-bottom: 36px;
          max-width: 520px;
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: 0.2s;
          opacity: 0;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: 0.3s;
          opacity: 0;
        }

        .hero-btn {
          padding: 15px 32px;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'Poppins', sans-serif;
          border: none;
        }

        .hero-btn-primary {
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          box-shadow: 0 4px 18px rgba(201, 168, 76, 0.25);
          letter-spacing: 0.5px;
        }

        .hero-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(201, 168, 76, 0.3);
        }

        .hero-btn-secondary {
          background: transparent;
          color: #1a1a2e;
          border: 2px solid #e5e5e0;
        }

        .hero-btn-secondary:hover {
          border-color: #c9a84c;
          color: #c9a84c;
          transform: translateY(-3px);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
        }

        .hero-images {
          position: relative;
          height: 520px;
          animation: fadeIn 0.8s ease forwards;
          animation-delay: 0.3s;
          opacity: 0;
        }

        .hero-img-main {
          position: absolute;
          top: 0;
          right: 0;
          width: 85%;
          height: 420px;
          object-fit: cover;
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .hero-img-small {
          position: absolute;
          bottom: 20px;
          left: 0;
          width: 200px;
          height: 200px;
          object-fit: cover;
          border-radius: 20px;
          border: 5px solid #fff;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
          animation: float 4s ease-in-out infinite;
        }
        
        .hero-img-small:hover {
          animation-play-state: paused;
        }

        .hero-stat-float {
          position: absolute;
          bottom: 100px;
          right: -10px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 16px 22px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
          animation: float 5s ease-in-out infinite;
          animation-delay: 1s;
        }

        .hero-stat-float .stat-num {
          font-family: 'Poppins', serif;
          font-size: 28px;
          font-weight: 800;
          color: #c9a84c;
        }

        .hero-stat-float .stat-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
        }

        /* ==================== STATS BAR ==================== */
        .stats-bar {
          background: #1a1a2e;
          padding: 3rem clamp(1.5rem, 5vw, 4rem);
        }

        .stats-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .stat-item {
          text-align: center;
          padding: 1.5rem;
          transition: transform 0.3s ease;
        }

        .stat-number {
          font-family: 'Poppins', serif;
          font-size: 2.5rem;
          font-weight: 800;
          color: #c9a84c;
          margin-bottom: 6px;
        }

        .stat-label {
          font-size: 14px;
          color: #9ca3af;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        /* ==================== FEATURES ==================== */
        .features-section {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          background: #fff;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(201, 168, 76, 0.1);
          border: 1px solid rgba(201, 168, 76, 0.2);
          border-radius: 50px;
          padding: 6px 16px;
          margin-bottom: 16px;
          font-size: 12px;
          color: #a88832;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .section-title {
          font-family: 'Poppins', serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 800;
          color: #1a1a2e;
          margin-bottom: 14px;
        }

        .section-desc {
          font-size: 16px;
          color: #6b7280;
          max-width: 550px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .features-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .feature-card {
          background: #fafaf8;
          border: 1px solid #e5e5e0;
          border-radius: 20px;
          padding: 2.5rem 2rem;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: default;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.05);
          border-color: rgba(201, 168, 76, 0.4);
          background: #fff;
        }

        .feature-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, rgba(201, 168, 76, 0.1), rgba(201, 168, 76, 0.05));
          color: #a88832;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          transition: all 0.3s ease;
        }

        .feature-card:hover .feature-icon {
          transform: scale(1.05);
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: white;
          box-shadow: 0 6px 18px rgba(201, 168, 76, 0.25);
        }

        .feature-title {
          font-family: 'Poppins', serif;
          font-size: 18px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 10px;
        }

        .feature-desc {
          font-size: 14px;
          color: #6b7280;
          line-height: 1.6;
        }
        
        /* ==================== PROCESS ==================== */
        .process-section {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          background: #1a1a2e;
          color: white;
          position: relative;
          overflow: hidden;
        }
        
        .process-section .section-title {
          color: white;
        }
        
        .process-section .section-desc {
          color: #9ca3af;
        }
        
        .process-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          position: relative;
        }

        .process-card {
          text-align: center;
          transition: transform 0.3s ease;
        }
        
        .process-card:hover {
          transform: translateY(-4px);
        }
        
        .process-step-num {
          width: 70px;
          height: 70px;
          background: #1a1a2e;
          border: 2px solid #c9a84c;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-family: 'Poppins', serif;
          font-size: 20px;
          font-weight: 800;
          color: #c9a84c;
          transition: all 0.3s ease;
        }
        
        .process-card:hover .process-step-num {
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: white;
          box-shadow: 0 0 20px rgba(201, 168, 76, 0.3);
          transform: scale(1.05);
        }

        .process-title {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 12px;
          font-family: 'Poppins', serif;
        }
        
        .process-desc {
          font-size: 14px;
          color: #9ca3af;
          line-height: 1.6;
        }

        /* ==================== SHOWCASE ==================== */
        .showcase-section {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          background: linear-gradient(135deg, #fafaf8 0%, #f5f0e8 100%);
        }

        .showcase-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .showcase-card {
          background: #fff;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid #e5e5e0;
        }

        .showcase-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
          border-color: rgba(201, 168, 76, 0.3);
        }

        .showcase-img-wrap {
          position: relative;
          height: 280px;
          overflow: hidden;
        }

        .showcase-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .showcase-card:hover .showcase-img-wrap img {
          transform: scale(1.05);
        }

        .showcase-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .showcase-content {
          padding: 22px;
        }

        .showcase-name {
          font-family: 'Poppins', serif;
          font-size: 19px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 10px;
        }

        .showcase-desc {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .showcase-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .showcase-price {
          font-size: 20px;
          font-weight: 800;
          color: #c9a84c;
          font-family: 'Poppins', serif;
        }

        .showcase-link {
          font-size: 13px;
          color: #c9a84c;
          font-weight: 600;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
          background: rgba(201, 168, 76, 0.1);
          padding: 8px 14px;
          border-radius: 8px;
        }

        .showcase-card:hover .showcase-link {
          background: #c9a84c;
          color: white;
        }

        /* ==================== CTA ==================== */
        .cta-section {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          background: linear-gradient(135deg, #c9a84c, #a88832);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cta-title {
          font-family: 'Poppins', serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: #fff;
          margin-bottom: 16px;
          position: relative;
        }

        .cta-desc {
          font-size: 17px;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 36px;
          max-width: 550px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
          position: relative;
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 36px;
          background: #fff;
          color: #1a1a2e;
          border: none;
          border-radius: 14px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          text-decoration: none;
          font-family: 'Poppins', sans-serif;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.1);
          position: relative;
        }

        .cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        /* ==================== RESPONSIVE ==================== */
        @media (max-width: 1024px) {
          .features-grid, .process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }
          .hero-desc {
            margin: 0 auto 36px;
          }
          .hero-actions {
            justify-content: center;
          }
          .hero-images {
            height: 350px;
          }
          .hero-img-main {
            width: 100%;
            height: 300px;
          }
          .hero-img-small {
            width: 140px;
            height: 140px;
            bottom: 0;
          }
          .hero-stat-float {
            bottom: 60px;
            right: 10px;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
          .features-grid, .process-grid {
            grid-template-columns: 1fr;
          }
          .showcase-grid {
            grid-template-columns: 1fr;
          }
          .hardware-banner {
            flex-direction: column;
          }
          .hardware-banner-content {
            text-align: center;
          }
          .testimonials-grid, .location-inner {
            grid-template-columns: 1fr;
          }
        }
        
        /* ==================== NEW SECTIONS ==================== */
        .hardware-banner {
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          padding: 4rem clamp(1.5rem, 5vw, 4rem);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          color: white;
        }
        .hardware-banner-content h2 {
          font-family: 'Poppins', serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 800;
          margin-bottom: 1rem;
        }
        .hardware-banner-content h2 span {
          color: #c9a84c;
        }
        .hardware-banner-content p {
          color: #9ca3af;
          font-size: 16px;
          margin-bottom: 1.5rem;
          max-width: 500px;
        }
        .hardware-img-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .hardware-img-grid img {
          width: 150px;
          height: 150px;
          object-fit: cover;
          border-radius: 12px;
          border: 2px solid rgba(201, 168, 76, 0.3);
        }
        .testimonials-section {
          padding: 5rem clamp(1.5rem, 5vw, 4rem);
          background: #fafaf8;
        }
        .testimonials-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .testimonial-card {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          border: 1px solid #e5e5e0;
        }
        .testimonial-stars {
          color: #c9a84c;
          margin-bottom: 1rem;
          display: flex;
        }
        .location-section {
          padding: 5rem clamp(1.5rem, 5vw, 4rem);
          background: white;
        }
        .location-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }
        .location-card {
          background: #fafaf8;
          padding: 3.5rem 3rem;
          border-radius: 24px;
          border: 1px solid #e5e5e0;
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="hero" id="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span><Zap className="w-4 h-4"/> Premium Doors & Hardware 2025</span>
            </div>
            <h1 className="hero-title">
              Crafting <span className="highlight">Premium Spaces</span> for Your Dream Home
            </h1>
            <p className="hero-desc">
              Discover Akole's finest collection of luxury doors and premium architectural hardware. 
              Find the perfect match for your home.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="hero-btn hero-btn-primary">
                Explore Collection <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/contact" className="hero-btn hero-btn-secondary">
                <Phone className="w-5 h-5" /> Get Free Quote
              </Link>
            </div>
          </div>

          <div className="hero-images">
            <img src={door1} alt="Premium luxury wooden door" className="hero-img-main" />
            <img src={door2} alt="Designer white door" className="hero-img-small" />
            <div className="hero-stat-float">
              <div className="stat-num">
                <CountUp end={15000} suffix="+" />
              </div>
              <div className="stat-label">Happy Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stats-bar">
        <div className="stats-grid">
          {statsData.map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-number">
                <CountUp end={s.number} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <div className="section-header">
          <div className="section-tag">
            <CheckCircle2 className="w-4 h-4"/> Why Choose Us
          </div>
          <h2 className="section-title">The Samarth Doors Advantage</h2>
          <p className="section-desc">
            Every product we offer is a testament to quality, design, and 
            uncompromising attention to detail.
          </p>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="process-section">
        <div className="section-header">
          <div className="section-tag" style={{background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)'}}>
            <Zap className="w-4 h-4"/> Our Process
          </div>
          <h2 className="section-title">How We Work</h2>
          <p className="section-desc">
            A seamless journey from conceptualization to the final installation of your premium door.
          </p>
        </div>
        
        <div className="process-grid">
          {processSteps.map((p, idx) => (
            <div key={idx} className="process-card">
              <div className="process-step-num">{p.step}</div>
              <h3 className="process-title">{p.title}</h3>
              <p className="process-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SHOWCASE SECTION */}
      <section className="showcase-section">
        <div className="section-header">
          <div className="section-tag">
            <Star className="w-4 h-4"/> Featured Doors
          </div>
          <h2 className="section-title">Our Bestsellers</h2>
          <p className="section-desc">
            Explore our most loved door designs, chosen by thousands of happy homeowners.
          </p>
        </div>
        <div className="showcase-grid">
          <div className="showcase-card">
            <div className="showcase-img-wrap">
              <img src={door1} alt="Royal Teak Wooden Door" />
              <span className="showcase-badge"><Star className="w-3 h-3"/> Bestseller</span>
            </div>
            <div className="showcase-content">
              <h3 className="showcase-name">Royal Teak Wooden Door</h3>
              <p className="showcase-desc">Handcrafted solid teak door with premium brass fittings and elegant carvings.</p>
              <div className="showcase-footer">
                <span className="showcase-price">₹28,999</span>
                <Link to="/products" className="showcase-link">Details <ArrowRight className="w-4 h-4"/></Link>
              </div>
            </div>
          </div>
          <div className="showcase-card">
            <div className="showcase-img-wrap">
              <img src={door2} alt="Modern White Panel Door" />
              <span className="showcase-badge"><Star className="w-3 h-3"/> Popular</span>
            </div>
            <div className="showcase-content">
              <h3 className="showcase-name">Modern White Panel Door</h3>
              <p className="showcase-desc">Contemporary white panel door with sleek design perfect for modern interiors.</p>
              <div className="showcase-footer">
                <span className="showcase-price">₹18,499</span>
                <Link to="/products" className="showcase-link">Details <ArrowRight className="w-4 h-4"/></Link>
              </div>
            </div>
          </div>
          <div className="showcase-card">
            <div className="showcase-img-wrap">
              <img src={door3} alt="Security Steel Door" />
              <span className="showcase-badge"><Zap className="w-3 h-3"/> New</span>
            </div>
            <div className="showcase-content">
              <h3 className="showcase-name">Security Steel Door</h3>
              <p className="showcase-desc">Heavy-duty steel security door with multi-point locking and elegant design.</p>
              <div className="showcase-footer">
                <span className="showcase-price">₹35,999</span>
                <Link to="/products" className="showcase-link">Details <ArrowRight className="w-4 h-4"/></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HARDWARE BANNER */}
      <section className="hardware-banner">
        <div className="hardware-banner-content">
          <h2>Premium <span>Architectural Hardware</span></h2>
          <p>Complete your doors with our exclusive collection of luxury handles, locks, hinges, and accessories.</p>
          <Link to="/products" className="hero-btn hero-btn-primary">View Hardware</Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">What Our Customers Say</h2>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars"><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/></div>
            <p>"Excellent quality doors and hardware. The owner, Dhanesh, provided great suggestions for our new home. Highly recommended in Akole!"</p>
            <p style={{ marginTop: '1rem', fontWeight: 600 }}>- Swapnil K.</p>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars"><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/></div>
            <p>"Samarth Doors Galary has the best collection of modern locks and handles. The finishing is top-notch."</p>
            <p style={{ marginTop: '1rem', fontWeight: 600 }}>- Rahul S.</p>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars"><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/><Star fill="currentColor" size={16}/></div>
            <p>"Very satisfied with the quick delivery and installation service. Premium products at a very reasonable price."</p>
            <p style={{ marginTop: '1rem', fontWeight: 600 }}>- Amit M.</p>
          </div>
        </div>
      </section>

      {/* LOCATION & INSTAGRAM */}
      <section className="location-section">
        <div className="location-inner">
          <div className="location-card">
            <h2 className="section-title">Visit Our Showroom</h2>
            <p style={{ marginTop: '1rem', marginBottom: '2.5rem', color: '#6b7280', fontSize: '16px', lineHeight: '1.6' }}>
              Come and experience the quality of our premium doors and architectural hardware in person.
            </p>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '10px', background: 'rgba(201, 168, 76, 0.1)', borderRadius: '10px', color: '#c9a84c' }}>
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <strong style={{ display: 'block', marginBottom: '4px', fontSize: '15px' }}>Showroom Address</strong>
                <span style={{ color: '#4b5563', fontSize: '14px', lineHeight: '1.5' }}>Near Devthan Road, near Kuber Agro, Akole, Maharashtra</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '30px' }}>
              <div style={{ padding: '10px', background: 'rgba(201, 168, 76, 0.1)', borderRadius: '10px', color: '#c9a84c' }}>
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <strong style={{ display: 'block', marginBottom: '4px', fontSize: '15px' }}>Contact Number</strong>
                <span style={{ color: '#4b5563', fontSize: '14px' }}>+91 9579652937</span>
              </div>
            </div>
            <a href="https://www.instagram.com/samarth_doors.galary?igsh=NWsyN2FkeG1idWwy" target="_blank" rel="noopener noreferrer" className="hero-btn" style={{ background: 'linear-gradient(135deg, #E1306C, #C13584)', color: 'white' }}>
              Follow on Instagram
            </a>
          </div>
          <div style={{ borderRadius: '20px', overflow: 'hidden', height: '100%', minHeight: '300px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.639535032062!2d73.9975769!3d19.5393165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd0dd4fc1bfdd7%3A0x63fe27df8e858df3!2sAkole%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2 className="cta-title">Ready to Transform Your Space?</h2>
        <p className="cta-desc">
          Get a free consultation and quote for your dream door. 
          Our experts are just a WhatsApp message away.
        </p>
        <Link to="/products" className="cta-btn">
          Browse Our Collection <ArrowRight className="w-5 h-5"/>
        </Link>
      </section>
    </>
  );
}
