import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const message = `📬 *New Contact Inquiry — Samarth Doors Galary*

━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Phone:* ${formData.phone}
📌 *Subject:* ${formData.subject}
━━━━━━━━━━━━━━━━━━━

💬 *Message:*
${formData.message}

━━━━━━━━━━━━━━━━━━━
📅 *Date:* ${new Date().toLocaleDateString("en-IN")}
_Sent from Samarth Doors Galary Website Contact Form_`;

    const whatsappNumber = "919579652937";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <style>{`
        .contact-hero {
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          padding: 5rem clamp(1.5rem, 5vw, 4rem) 4rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .contact-hero::before {
          content: '';
          position: absolute;
          bottom: -150px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.1) 0%, transparent 70%);
          border-radius: 50%;
        }

        .contact-hero h1 {
          font-family: 'Poppins', serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: #fff;
          margin-bottom: 12px;
          position: relative;
        }

        .contact-hero h1 span { color: #c9a84c; }

        .contact-hero p {
          font-size: 16px;
          color: #9ca3af;
          max-width: 500px;
          margin: 0 auto;
          position: relative;
        }

        .contact-section {
          padding: 4rem clamp(1.5rem, 5vw, 4rem) 2rem;
          background: #fafaf8;
        }

        .contact-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 3rem;
        }

        /* Info Side */
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .info-card {
          background: #fff;
          border: 1px solid #e5e5e0;
          border-radius: 20px;
          padding: 2rem;
          transition: all 0.3s;
        }

        .info-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.06);
          border-color: rgba(201, 168, 76, 0.3);
        }

        .info-card-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 12px;
        }

        .info-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(201, 168, 76, 0.1), rgba(201, 168, 76, 0.05));
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c9a84c;
        }

        .info-label {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .info-value {
          font-size: 14px;
          color: #6b7280;
          line-height: 1.6;
          padding-left: 62px;
        }

        .whatsapp-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          color: #fff;
          border: none;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.3s;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
          font-family: 'Poppins', sans-serif;
        }

        .whatsapp-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 28px rgba(37, 211, 102, 0.4);
        }

        /* Form Side */
        .contact-form-card {
          background: #fff;
          border: 1px solid #e5e5e0;
          border-radius: 24px;
          padding: 2.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }

        .contact-form-card h2 {
          font-family: 'Poppins', serif;
          font-size: 24px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 6px;
        }

        .contact-form-card .subtitle {
          font-size: 14px;
          color: #9ca3af;
          margin-bottom: 28px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          margin-bottom: 18px;
        }

        .form-group label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 7px;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 13px 16px;
          border: 1.5px solid #e5e5e0;
          border-radius: 12px;
          font-size: 14px;
          font-family: 'Poppins', sans-serif;
          color: #1a1a2e;
          background: #fafaf8;
          transition: all 0.2s;
          outline: none;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          border-color: #c9a84c;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(201, 168, 76, 0.1);
        }

        .form-group textarea {
          height: 120px;
          resize: vertical;
        }

        .form-submit {
          width: 100%;
          padding: 15px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: 'Poppins', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 4px 20px rgba(201, 168, 76, 0.25);
          margin-top: 8px;
        }

        .form-submit:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(201, 168, 76, 0.35);
        }

        .form-success {
          text-align: center;
          padding: 16px;
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          border-radius: 12px;
          margin-top: 16px;
          color: #16a34a;
          font-weight: 600;
          font-size: 14px;
        }

        /* Map Section */
        .contact-map {
          padding: 1rem clamp(1.5rem, 5vw, 4rem) 4rem;
          background: #fafaf8;
        }

        .map-inner {
          max-width: 1280px;
          margin: 0 auto;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid #e5e5e0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
        }

        .map-inner iframe {
          width: 100%;
          height: 350px;
          border: none;
        }

        @media (max-width: 768px) {
          .contact-inner {
            grid-template-columns: 1fr;
          }
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="contact-hero">
        <h1>Get In <span>Touch</span></h1>
        <p>We'd love to hear from you. Reach out for custom quotes, inquiries, or just to say hello.</p>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <div className="contact-inner">
          {/* Info Side */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-card-header">
                <div className="info-icon">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="info-label">Visit Our Showroom</span>
              </div>
              <p className="info-value">
                Near Devthan Road, near Kuber Agro,<br />
                Akole, Maharashtra
              </p>
            </div>

            <div className="info-card">
              <div className="info-card-header">
                <div className="info-icon">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="info-label">Call Us</span>
              </div>
              <p className="info-value">
                +91 9579652937
              </p>
            </div>

            <div className="info-card">
              <div className="info-card-header">
                <div className="info-icon">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="info-label">Email Us</span>
              </div>
              <p className="info-value">
                info@doorcraft.com<br />
                sales@doorcraft.com
              </p>
            </div>

            <div className="info-card">
              <div className="info-card-header">
                <div className="info-icon">
                  <Clock className="w-6 h-6" />
                </div>
                <span className="info-label">Working Hours</span>
              </div>
              <p className="info-value">
                Mon — Sat: 9:00 AM – 7:00 PM<br />
                Sunday: Closed
              </p>
            </div>

            <a
              href="https://wa.me/919579652937?text=Hi%20Samarth%20Doors!%20I%20have%20an%20inquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <MessageCircle className="w-5 h-5"/> Chat on WhatsApp
            </a>
          </div>

          {/* Form Side */}
          <div className="contact-form-card">
            <h2>Send a Message</h2>
            <p className="subtitle">Fill out the form and we'll get back to you within 24 hours.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    <option value="">Select a topic</option>
                    <option value="Custom Door Inquiry">Custom Door Inquiry</option>
                    <option value="Product Information">Product Information</option>
                    <option value="Bulk Order">Bulk Order</option>
                    <option value="Installation Support">Installation Support</option>
                    <option value="Warranty Claim">Warranty Claim</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  placeholder="Tell us about your requirements..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="form-submit">
                <MessageCircle className="w-5 h-5" /> Send via WhatsApp
              </button>

              {submitted && (
                <div className="form-success">
                  ✅ Message sent! We'll respond shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="contact-map">
        <div className="map-inner">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.639535032062!2d73.9975769!3d19.5393165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd0dd4fc1bfdd7%3A0x63fe27df8e858df3!2sAkole%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            title="Samarth Doors Galary Location"
          />
        </div>
      </section>
    </>
  );
}
