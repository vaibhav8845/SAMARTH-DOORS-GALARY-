import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaInstagram } from "react-icons/fa";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Products", path: "/products" },
  { label: "Services", path: "/services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <style>{`
        .dc-navbar {
          position: sticky;
          top: 0;
          width: 100%;
          height: 72px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(201, 168, 76, 0.1);
          display: flex;
          align-items: center;
          padding: 0 clamp(1rem, 4vw, 3rem);
          z-index: 999;
          transition: all 0.3s ease;
        }

        .dc-navbar.scrolled {
          box-shadow: 0 4px 30px rgba(26, 26, 46, 0.08);
          height: 64px;
        }

        .dc-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .dc-brand-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #fff;
          font-weight: 800;
          font-family: 'Poppins', serif;
          letter-spacing: -1px;
          box-shadow: 0 2px 12px rgba(201, 168, 76, 0.3);
          transition: transform 0.3s ease;
        }

        .dc-brand:hover .dc-brand-icon {
          transform: rotate(-5deg) scale(1.05);
        }

        .dc-brand-text {
          font-family: 'Poppins', serif;
          font-size: 20px;
          font-weight: 700;
          color: #1a1a2e;
          letter-spacing: -0.5px;
        }

        .dc-brand-text span {
          color: #c9a84c;
        }

        .dc-nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
          list-style: none;
          margin: 0 auto;
        }

        .dc-nav-links a {
          text-decoration: none;
          font-size: 14px;
          color: #6b7280;
          padding: 8px 18px;
          border-radius: 10px;
          transition: all 0.2s ease;
          font-weight: 500;
          cursor: pointer;
          position: relative;
          letter-spacing: 0.3px;
        }

        .dc-nav-links a:hover {
          color: #c9a84c;
          background: rgba(201, 168, 76, 0.08);
        }

        .dc-nav-links a.active {
          color: #c9a84c;
          font-weight: 600;
          background: rgba(201, 168, 76, 0.1);
        }

        .dc-nav-cta {
          flex-shrink: 0;
        }

        .dc-btn-primary {
          padding: 10px 24px;
          border-radius: 10px;
          font-size: 14px;
          border: none;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Poppins', sans-serif;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          box-shadow: 0 2px 12px rgba(201, 168, 76, 0.25);
          text-decoration: none;
        }

        .dc-btn-primary:hover {
          background: linear-gradient(135deg, #a88832, #8a6e20);
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(201, 168, 76, 0.35);
        }

        .dc-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 24px;
          color: #1a1a2e;
          padding: 6px;
          margin-left: auto;
          line-height: 1;
          border-radius: 8px;
          transition: background 0.2s;
        }

        .dc-hamburger:hover {
          background: rgba(201, 168, 76, 0.1);
        }

        .dc-mobile-menu {
          display: flex;
          flex-direction: column;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(201, 168, 76, 0.15);
          padding: 12px 1.5rem 20px;
          gap: 4px;
          position: sticky;
          top: 72px;
          z-index: 998;
          animation: fadeIn 0.2s ease;
        }

        .dc-mobile-menu a {
          text-decoration: none;
          font-size: 15px;
          color: #6b7280;
          padding: 12px 16px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.2s ease;
          cursor: pointer;
          font-weight: 500;
        }

        .dc-mobile-menu a:hover,
        .dc-mobile-menu a.active {
          background: rgba(201, 168, 76, 0.1);
          color: #c9a84c;
        }

        .dc-mobile-cta {
          margin-top: 12px;
          padding-top: 16px;
          border-top: 1px solid rgba(201, 168, 76, 0.15);
        }

        .dc-mobile-cta .dc-btn-primary {
          width: 100%;
          justify-content: center;
          padding: 13px;
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .dc-nav-links,
          .dc-nav-cta {
            display: none !important;
          }
          .dc-hamburger {
            display: flex !important;
          }
        }
      `}</style>

      <nav className={`dc-navbar${scrolled ? " scrolled" : ""}`}>
        <Link to="/" className="dc-brand">
          <div className="dc-brand-icon">SD</div>
          <span className="dc-brand-text">
            Samarth<span> Doors Galary</span>
          </span>
        </Link>

        <ul className="dc-nav-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.path}
                className={location.pathname === link.path ? "active" : ""}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="dc-nav-cta">
          <Link to="/products" className="dc-btn-primary">
            View Collection
          </Link>
        </div>

        <button
          className="dc-hamburger"
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div className="dc-mobile-menu">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={location.pathname === link.path ? "active" : ""}
            >
              {link.label}
            </Link>
          ))}
          <div className="dc-mobile-cta">
            <Link to="/products" className="dc-btn-primary">
              View Collection
            </Link>
          </div>
        </div>
      )}
    </>
  );
}