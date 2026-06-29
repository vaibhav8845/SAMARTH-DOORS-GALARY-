import door1 from "../../assets/door1.png";
import door5 from "../../assets/door5.png";

const milestones = [
  { year: "2005", title: "Founded", desc: "Started as a small workshop with a vision for premium craftsmanship" },
  { year: "2010", title: "First Factory", desc: "Opened our state-of-the-art manufacturing facility" },
  { year: "2015", title: "10,000 Doors", desc: "Milestone of delivering 10,000+ premium doors across India" },
  { year: "2020", title: "Pan-India Reach", desc: "Expanded to serve customers in all major cities nationwide" },
  { year: "2025", title: "Innovation Leader", desc: "Pioneering smart door technology with luxury craftsmanship" },
];

const values = [
  { icon: "💎", title: "Quality First", desc: "Only the finest materials pass our rigorous quality standards" },
  { icon: "🤝", title: "Customer Trust", desc: "Building lasting relationships through transparency and reliability" },
  { icon: "🎯", title: "Precision", desc: "Every measurement, cut, and finish is executed with perfection" },
  { icon: "🌱", title: "Sustainability", desc: "Responsibly sourced materials and eco-friendly manufacturing" },
];

const team = [
  { name: "Dhanesh Bhalerao", role: "Owner & Founder", emoji: "👨‍💼" },
  { name: "Anita Desai", role: "Head of Design", emoji: "👩‍🎨" },
  { name: "Ravi Krishnan", role: "Master Craftsman", emoji: "👨‍🔧" },
  { name: "Sneha Gupta", role: "Customer Relations", emoji: "👩‍💻" },
];

export default function About() {
  return (
    <>
      <style>{`
        .about-hero {
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          padding: 5rem clamp(1.5rem, 5vw, 4rem) 4rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .about-hero::before {
          content: '';
          position: absolute;
          top: -100px;
          left: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.1) 0%, transparent 70%);
          border-radius: 50%;
        }

        .about-hero h1 {
          font-family: 'Poppins', serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: #fff;
          margin-bottom: 12px;
          position: relative;
        }

        .about-hero h1 span { color: #c9a84c; }

        .about-hero p {
          font-size: 16px;
          color: #9ca3af;
          max-width: 550px;
          margin: 0 auto;
          position: relative;
        }

        /* Story Section */
        .about-story {
          padding: 5rem clamp(1.5rem, 5vw, 4rem);
          background: #fff;
        }

        .story-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .story-images {
          position: relative;
          height: 450px;
        }

        .story-img-1 {
          width: 70%;
          height: 350px;
          object-fit: cover;
          border-radius: 20px;
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
        }

        .story-img-2 {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 55%;
          height: 250px;
          object-fit: cover;
          border-radius: 20px;
          border: 5px solid #fff;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
        }

        .story-exp-badge {
          position: absolute;
          top: 20px;
          right: 40px;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 24px rgba(201, 168, 76, 0.3);
        }

        .story-exp-badge .num {
          font-family: 'Poppins', serif;
          font-size: 32px;
          font-weight: 800;
          line-height: 1;
        }

        .story-exp-badge .text {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
        }

        .story-content .section-tag {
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

        .story-content h2 {
          font-family: 'Poppins', serif;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          font-weight: 800;
          color: #1a1a2e;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .story-content p {
          font-size: 15px;
          color: #6b7280;
          line-height: 1.8;
          margin-bottom: 14px;
        }

        /* Values */
        .about-values {
          padding: 5rem clamp(1.5rem, 5vw, 4rem);
          background: #fafaf8;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-header .section-tag {
          display: inline-flex;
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

        .section-header h2 {
          font-family: 'Poppins', serif;
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          font-weight: 800;
          color: #1a1a2e;
          margin-bottom: 10px;
        }

        .section-header p {
          font-size: 15px;
          color: #6b7280;
          max-width: 500px;
          margin: 0 auto;
        }

        .values-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .value-card {
          background: #fff;
          border: 1px solid #e5e5e0;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s;
        }

        .value-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
          border-color: rgba(201, 168, 76, 0.3);
        }

        .value-icon {
          font-size: 40px;
          margin-bottom: 16px;
        }

        .value-title {
          font-family: 'Poppins', serif;
          font-size: 18px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 8px;
        }

        .value-desc {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.6;
        }

        /* Timeline */
        .about-timeline {
          padding: 5rem clamp(1.5rem, 5vw, 4rem);
          background: #fff;
        }

        .timeline-items {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .timeline-items::before {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, #c9a84c, #e5e5e0);
        }

        .timeline-item {
          display: flex;
          align-items: center;
          margin-bottom: 2.5rem;
          position: relative;
        }

        .timeline-item:nth-child(odd) {
          flex-direction: row;
        }

        .timeline-item:nth-child(even) {
          flex-direction: row-reverse;
        }

        .timeline-content {
          width: 45%;
          background: #fafaf8;
          border: 1px solid #e5e5e0;
          border-radius: 16px;
          padding: 1.5rem;
          transition: all 0.3s;
        }

        .timeline-content:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
        }

        .timeline-year {
          font-family: 'Poppins', serif;
          font-size: 22px;
          font-weight: 800;
          color: #c9a84c;
          margin-bottom: 4px;
        }

        .timeline-title {
          font-size: 16px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 6px;
        }

        .timeline-desc {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.5;
        }

        .timeline-dot {
          width: 16px;
          height: 16px;
          background: #c9a84c;
          border-radius: 50%;
          border: 3px solid #fff;
          box-shadow: 0 0 0 3px rgba(201, 168, 76, 0.3);
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
        }

        /* Team */
        .about-team {
          padding: 5rem clamp(1.5rem, 5vw, 4rem);
          background: linear-gradient(135deg, #1a1a2e, #16213e);
        }

        .about-team .section-header h2 {
          color: #fff;
        }

        .about-team .section-header p {
          color: #9ca3af;
        }

        .about-team .section-header .section-tag {
          background: rgba(201, 168, 76, 0.15);
          border-color: rgba(201, 168, 76, 0.25);
        }

        .team-grid {
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .team-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s;
        }

        .team-card:hover {
          background: rgba(255, 255, 255, 0.08);
          transform: translateY(-6px);
        }

        .team-emoji {
          font-size: 48px;
          margin-bottom: 16px;
        }

        .team-name {
          font-family: 'Poppins', serif;
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 4px;
        }

        .team-role {
          font-size: 12px;
          color: #c9a84c;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .story-inner {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .story-images {
            height: 320px;
          }
          .values-grid, .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .timeline-items::before {
            left: 20px;
          }
          .timeline-item,
          .timeline-item:nth-child(even) {
            flex-direction: row;
            padding-left: 50px;
          }
          .timeline-content {
            width: 100%;
          }
          .timeline-dot {
            left: 20px;
          }
        }

        @media (max-width: 480px) {
          .values-grid, .team-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="about-hero">
        <h1>About <span>Samarth Doors Galary</span></h1>
        <p>Two decades of excellence in crafting premium doors and hardware that transform spaces and protect what matters most.</p>
      </section>

      {/* STORY */}
      <section className="about-story">
        <div className="story-inner">
          <div className="story-images">
            <img src={door5} alt="DoorCraft workshop" className="story-img-1" />
            <img src={door1} alt="Craftsmanship detail" className="story-img-2" />
            <div className="story-exp-badge">
              <span className="num">20+</span>
              <span className="text">Years Exp.</span>
            </div>
          </div>
          <div className="story-content">
            <div className="section-tag">✦ Our Story</div>
            <h2>A Legacy of Craftsmanship & Innovation</h2>
            <p>
              Founded in 2005, Samarth Doors Galary began with a singular vision — 
              to create doors that are as beautiful as they are durable. What started as a passion 
              project by Dhanesh Bhalerao has grown into Akole's most 
              trusted premium door and hardware brand.
            </p>
            <p>
              Today, we combine traditional hand-carving techniques with modern manufacturing 
              technology to deliver doors that exceed expectations. Every door that leaves our 
              factory carries with it our commitment to perfection.
            </p>
            <p>
              With over 15,000 doors delivered across 200+ cities, we continue to set new 
              standards in the luxury door industry.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="section-header">
          <div className="section-tag">💎 Our Values</div>
          <h2>What Drives Us</h2>
          <p>Four pillars that define everything we do at Samarth Doors Galary.</p>
        </div>
        <div className="values-grid">
          {values.map((v) => (
            <div key={v.title} className="value-card">
              <div className="value-icon">{v.icon}</div>
              <h3 className="value-title">{v.title}</h3>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="about-timeline">
        <div className="section-header">
          <div className="section-tag">📅 Our Journey</div>
          <h2>Milestones That Define Us</h2>
        </div>
        <div className="timeline-items">
          {milestones.map((m) => (
            <div key={m.year} className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-year">{m.year}</div>
                <h4 className="timeline-title">{m.title}</h4>
                <p className="timeline-desc">{m.desc}</p>
              </div>
              <div className="timeline-dot" />
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="about-team">
        <div className="section-header">
          <div className="section-tag">👥 Our Team</div>
          <h2>The People Behind Samarth Doors</h2>
          <p>A passionate team dedicated to crafting your perfect door.</p>
        </div>
        <div className="team-grid">
          {team.map((t) => (
            <div key={t.name} className="team-card">
              <div className="team-emoji">{t.emoji}</div>
              <h4 className="team-name">{t.name}</h4>
              <p className="team-role">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
