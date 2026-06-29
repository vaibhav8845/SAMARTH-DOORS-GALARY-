import React from "react";
import { Link } from "react-router-dom";
import { Wrench, Truck, Shield, Home, ArrowRight, CheckCircle2, Sparkles, Lock } from "lucide-react";
import door1 from "../../assets/door1.png";

const Services = () => {
  return (
    <div className="services-page">
      <style>{`
        .services-hero {
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          padding: 6rem clamp(1.5rem, 5vw, 4rem) 5rem;
          text-align: center;
          color: white;
          font-family: 'Poppins', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .services-hero::before {
          content: '';
          position: absolute;
          top: -150px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.15) 0%, transparent 70%);
          border-radius: 50%;
        }

        .services-hero h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          margin-bottom: 1.5rem;
          font-family: 'Poppins', serif;
          position: relative;
        }

        .services-hero h1 span {
          color: #c9a84c;
        }
        
        .services-hero p {
          font-size: 17px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .services-grid {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          background: #fafaf8;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2.5rem;
          font-family: 'Poppins', sans-serif;
          max-width: 1280px;
          margin: 0 auto;
        }

        .service-card {
          background: white;
          padding: 3rem 2rem;
          border-radius: 20px;
          border: 1px solid #e5e5e0;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.08);
          border-color: rgba(201, 168, 76, 0.3);
        }

        .service-icon {
          width: 72px;
          height: 72px;
          margin: 0 auto 24px;
          background: linear-gradient(135deg, rgba(201, 168, 76, 0.1), rgba(201, 168, 76, 0.05));
          color: #c9a84c;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.4s ease;
        }

        .service-card:hover .service-icon {
          transform: scale(1.1) rotate(5deg);
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: white;
          box-shadow: 0 8px 24px rgba(201, 168, 76, 0.3);
        }

        .service-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 0.8rem;
          font-family: 'Poppins', serif;
        }

        .service-desc {
          color: #6b7280;
          line-height: 1.6;
          font-size: 14.5px;
        }
        
        /* New Section: Why Premium Matters */
        .why-premium {
          padding: 6rem clamp(1.5rem, 5vw, 4rem);
          background: white;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          max-width: 1280px;
          margin: 0 auto;
        }
        
        .why-content h2 {
          font-family: 'Poppins', serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 800;
          color: #1a1a2e;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }
        
        .why-content h2 span {
          color: #c9a84c;
        }
        
        .why-content p {
          color: #6b7280;
          line-height: 1.7;
          margin-bottom: 2rem;
          font-size: 16px;
        }
        
        .why-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2.5rem;
        }
        
        .why-list li {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 16px;
          font-weight: 500;
          color: #1a1a2e;
        }
        
        .why-list li svg {
          color: #c9a84c;
        }
        
        .why-image {
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
          height: 100%;
          min-height: 400px;
        }
        
        .why-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        
        .why-image:hover img {
          transform: scale(1.05);
        }
        
        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
          font-family: 'Poppins', sans-serif;
          box-shadow: 0 4px 15px rgba(201, 168, 76, 0.3);
        }

        .cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(201, 168, 76, 0.4);
        }
        
        @media (max-width: 900px) {
          .why-premium {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .why-list {
            align-items: center;
          }
          .why-image {
            min-height: 300px;
          }
        }
      `}</style>

      <section className="services-hero">
        <h1>Our Premium <span>Services</span></h1>
        <p>Expert solutions for all your premium door needs, ensuring the highest standards from conceptualization to execution.</p>
      </section>

      <section className="services-grid">
        <div className="service-card">
          <div className="service-icon"><Wrench className="w-8 h-8" /></div>
          <h3 className="service-title">Custom Design</h3>
          <p className="service-desc">We craft bespoke doors tailored precisely to your architectural requirements and aesthetic preferences.</p>
        </div>
        
        <div className="service-card">
          <div className="service-icon"><Truck className="w-8 h-8" /></div>
          <h3 className="service-title">Safe Delivery</h3>
          <p className="service-desc">Nationwide secure delivery with robust packaging, ensuring your premium products arrive in pristine condition.</p>
        </div>

        <div className="service-card">
          <div className="service-icon"><Home className="w-8 h-8" /></div>
          <h3 className="service-title">Expert Installation</h3>
          <p className="service-desc">Professional white-glove installation services by our trained specialists for a perfect and secure fit.</p>
        </div>

        <div className="service-card">
          <div className="service-icon"><Shield className="w-8 h-8" /></div>
          <h3 className="service-title">Maintenance & Care</h3>
          <p className="service-desc">Comprehensive after-sales service and maintenance programs to keep your doors beautiful for years.</p>
        </div>

        <div className="service-card">
          <div className="service-icon"><Sparkles className="w-8 h-8" /></div>
          <h3 className="service-title">Premium Finishing</h3>
          <p className="service-desc">Exclusive ultra-luxury polishing and multi-layer coating to give your door an everlasting, pristine shine.</p>
        </div>

        <div className="service-card">
          <div className="service-icon"><Lock className="w-8 h-8" /></div>
          <h3 className="service-title">Smart Security</h3>
          <p className="service-desc">Seamless integration of modern biometric locks, digital peepholes, and advanced security hardware.</p>
        </div>
      </section>
      
      <section className="why-premium">
        <div className="why-content">
          <h2>Elevating Spaces with <span>Master Craftsmanship</span></h2>
          <p>
            At Samarth Doors Galary, a door is not just an entryway—it's a statement piece. 
            We go beyond standard manufacturing to deliver an experience of luxury, security, 
            and unmatched aesthetic appeal.
          </p>
          
          <ul className="why-list">
            <li><CheckCircle2 className="w-5 h-5"/> Industry-leading materials & woods</li>
            <li><CheckCircle2 className="w-5 h-5"/> Termite, borer, and moisture resistant</li>
            <li><CheckCircle2 className="w-5 h-5"/> Advanced multi-point security locking</li>
            <li><CheckCircle2 className="w-5 h-5"/> End-to-end warranty support</li>
          </ul>
          
          <Link to="/contact" className="cta-btn">
            Get a Free Consultation <ArrowRight className="w-4 h-4"/>
          </Link>
        </div>
        <div className="why-image">
          <img src={door1} alt="Master Craftsmanship Door" />
        </div>
      </section>
    </div>
  );
};

export default Services;
