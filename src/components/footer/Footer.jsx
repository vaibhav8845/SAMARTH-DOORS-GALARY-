import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{`
        .dc-footer {
          background: #1a1a2e;
          color: #e5e5e0;
          padding: 0;
          font-family: 'Poppins', sans-serif;
        }

        .dc-footer-top {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 3rem;
          padding: 4rem clamp(1.5rem, 5vw, 4rem) 3rem;
          max-width: 1280px;
          margin: 0 auto;
        }

        .dc-footer-brand h3 {
          font-family: 'Poppins', serif;
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 16px;
          color: #fff;
        }

        .dc-footer-brand h3 span {
          color: #c9a84c;
        }

        .dc-footer-brand p {
          font-size: 14px;
          color: #9ca3af;
          line-height: 1.7;
          max-width: 320px;
        }

        .dc-footer-col h4 {
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 20px;
          color: #c9a84c;
        }

        .dc-footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .dc-footer-col ul a {
          color: #9ca3af;
          text-decoration: none;
          font-size: 14px;
          transition: all 0.2s;
          display: inline-block;
        }

        .dc-footer-col ul a:hover {
          color: #c9a84c;
          transform: translateX(4px);
        }

        .dc-footer-contact p {
          font-size: 14px;
          color: #9ca3af;
          margin-bottom: 10px;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .dc-footer-contact p span {
          font-size: 16px;
        }

        .dc-footer-bottom {
          border-top: 1px solid rgba(201, 168, 76, 0.15);
          padding: 20px clamp(1.5rem, 5vw, 4rem);
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1280px;
          margin: 0 auto;
        }

        .dc-footer-bottom p {
          font-size: 13px;
          color: #6b7280;
        }

        .dc-footer-social {
          display: flex;
          gap: 12px;
        }

        .dc-footer-social a {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(201, 168, 76, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c9a84c;
          text-decoration: none;
          font-size: 16px;
          transition: all 0.2s;
        }

        .dc-footer-social a:hover {
          background: #c9a84c;
          color: #1a1a2e;
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .dc-footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 3rem 1.5rem 2rem;
          }
          .dc-footer-bottom {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }
        }
      `}</style>

      <footer className="dc-footer">
        <div className="dc-footer-top">
          <div className="dc-footer-brand">
            <h3>Samarth<span>Doors Galary</span></h3>
            <p>
              Premium manufacturer and supplier of luxury wooden doors, steel security doors, 
              and high-end architectural hardware in Akole, Maharashtra.
            </p>
          </div>

          <div className="dc-footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="dc-footer-col">
            <h4>Products</h4>
            <ul>
              <li><Link to="/products">Wooden Doors</Link></li>
              <li><Link to="/products">Steel Doors</Link></li>
              <li><Link to="/products">Glass Doors</Link></li>
              <li><Link to="/products">Door Hardware</Link></li>
            </ul>
          </div>

          <div className="dc-footer-col dc-footer-contact">
            <h4>Contact Us</h4>
            <p><span><MapPin className="w-4 h-4"/></span> Near Devthan Road, near Kuber Agro, Akole, Maharashtra</p>
            <p><span><Phone className="w-4 h-4"/></span> +91 9579652937</p>
            <p><span><Clock className="w-4 h-4"/></span> Mon - Sat: 9:00 AM - 7:00 PM</p>
            <p style={{ marginTop: '10px', color: '#fff', fontSize: '15px' }}>Owner: <strong>Dhanesh Bhalerao</strong></p>
          </div>
        </div>

        <div className="dc-footer-bottom">
          <p>© {currentYear} Samarth Doors Galary. All rights reserved.</p>
          <div className="dc-footer-social">
            <a href="#" aria-label="Facebook"><FaFacebook className="w-4 h-4"/></a>
            <a href="https://www.instagram.com/samarth_doors.galary?igsh=NWsyN2FkeG1idWwy" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram className="w-4 h-4"/></a>
            <a href="#" aria-label="Twitter"><FaTwitter className="w-4 h-4"/></a>
            <a href="#" aria-label="YouTube"><FaYoutube className="w-4 h-4"/></a>
          </div>
        </div>
      </footer>
    </>
  );
}
