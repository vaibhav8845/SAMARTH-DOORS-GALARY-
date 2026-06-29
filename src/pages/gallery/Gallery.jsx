import React from "react";
import door1 from "../../assets/door1.png";
import door2 from "../../assets/door2.png";
import door3 from "../../assets/door3.png";
import door4 from "../../assets/door4.png";
import door5 from "../../assets/door5.png";
import door6 from "../../assets/door6.png";
import hardwareHandle from "../../assets/hardware_handle.png";
import hardwareLock from "../../assets/hardware_lock.png";
import hardwareHinges from "../../assets/hardware_hinges.png";
import hardwareAccessories from "../../assets/hardware_accessories.png";
import { useState } from "react";

const Gallery = () => {
  const [filter, setFilter] = useState("All");

  const images = [
    { src: door1, category: "Doors" },
    { src: door2, category: "Doors" },
    { src: door3, category: "Doors" },
    { src: door4, category: "Doors" },
    { src: door5, category: "Doors" },
    { src: door6, category: "Doors" },
    { src: hardwareHandle, category: "Hardware" },
    { src: hardwareLock, category: "Hardware" },
    { src: hardwareHinges, category: "Hardware" },
    { src: hardwareAccessories, category: "Hardware" },
  ];

  const filteredImages = filter === "All" ? images : images.filter((img) => img.category === filter);

  return (
    <div className="gallery-page">
      <style>{`
        .gallery-hero {
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          padding: 5rem clamp(1.5rem, 5vw, 4rem) 4rem;
          text-align: center;
          color: white;
          font-family: 'Poppins', sans-serif;
        }

        .gallery-hero h1 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .gallery-hero h1 span {
          color: #c9a84c;
        }
        
        .gallery-filters {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 2rem;
        }

        .filter-btn {
          padding: 8px 20px;
          border: 1px solid #c9a84c;
          background: transparent;
          color: #1a1a2e;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }

        .filter-btn.active, .filter-btn:hover {
          background: #c9a84c;
          color: white;
        }

        .gallery-grid {
          padding: 2rem clamp(1.5rem, 5vw, 4rem) 5rem;
          background: #fafaf8;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .gallery-item {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          transition: transform 0.3s;
          background: white;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          aspect-ratio: 4/5;
          display: block;
          transition: transform 0.5s;
        }
        
        .gallery-item:hover {
          transform: translateY(-5px);
        }
        
        .gallery-item:hover img {
          transform: scale(1.05);
        }
      `}</style>
      
      <section className="gallery-hero">
        <h1>Our <span>Gallery</span></h1>
        <p>A closer look at our exceptional craftsmanship.</p>
      </section>

      <section style={{ padding: '3rem clamp(1.5rem, 5vw, 4rem)', background: '#fafaf8' }}>
        <div className="gallery-filters">
          {["All", "Doors", "Hardware"].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="gallery-grid" style={{ padding: 0 }}>
          {filteredImages.map((img, index) => (
            <div key={index} className="gallery-item">
              <img src={img.src} alt={`Gallery item ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
