import React from "react";
import { useState } from "react";
import { ShoppingCart, Star, Filter, ArrowRight } from "lucide-react";
import BuyPopup from "../../components/BuyPopup/BuyPopup";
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

const products = [
  {
    id: 1,
    name: "Royal Teak Wooden Door",
    category: "Wooden",
    price: "₹28,999",
    originalPrice: "₹35,000",
    image: door1,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 245,
    desc: "Handcrafted solid teak wood door with premium brass fittings, elegant carvings, and a rich walnut finish. Perfect for main entrances.",
    features: ["Solid Teak Wood", "Brass Fittings", "Termite Resistant", "10-Year Warranty"],
  },
  {
    id: 2,
    name: "Modern White Panel Door",
    category: "Designer",
    price: "₹18,499",
    originalPrice: "₹24,000",
    image: door2,
    badge: "Popular",
    rating: 4.8,
    reviews: 189,
    desc: "Contemporary white panel door with sleek, minimalist design. Features a premium laminate finish ideal for modern living spaces.",
    features: ["Premium Laminate", "Moisture Proof", "Easy Maintenance", "5-Year Warranty"],
  },
  {
    id: 3,
    name: "Fortress Security Door",
    category: "Steel",
    price: "₹35,999",
    originalPrice: "₹42,000",
    image: door3,
    badge: "New Arrival",
    rating: 4.9,
    reviews: 167,
    desc: "Heavy-duty steel security door with multi-point locking system, elegant matte finish, and gold accent detailing.",
    features: ["16-Gauge Steel", "Multi-Point Lock", "Fire Resistant", "Lifetime Warranty"],
  },
  {
    id: 4,
    name: "Elite Glass Sliding Door",
    category: "Glass",
    price: "₹42,500",
    originalPrice: "₹52,000",
    image: door4,
    badge: "Premium",
    rating: 4.7,
    reviews: 134,
    desc: "Elegant sliding glass door with tempered glass panels and sleek aluminum frame. Brings natural light into your space.",
    features: ["Tempered Glass", "Aluminum Frame", "Smooth Sliding", "UV Protected"],
  },
  {
    id: 5,
    name: "Heritage Carved Door",
    category: "Wooden",
    price: "₹55,000",
    originalPrice: "₹68,000",
    image: door5,
    badge: "Exclusive",
    rating: 5.0,
    reviews: 98,
    desc: "Masterfully carved traditional door with intricate patterns, brass hardware, and premium teak wood. A statement piece.",
    features: ["Hand Carved", "Premium Teak", "Antique Brass", "Lifetime Warranty"],
  },
  {
    id: 6,
    name: "Contemporary Flush Door",
    category: "Laminate",
    price: "₹12,999",
    originalPrice: "₹16,000",
    image: door6,
    badge: "Value Pick",
    rating: 4.6,
    reviews: 312,
    desc: "Modern flush door with premium laminate finish. Lightweight yet durable, perfect for bedrooms and interior spaces.",
    features: ["High-Pressure Laminate", "Lightweight", "Sound Insulated", "3-Year Warranty"],
  },
  {
    id: 7,
    name: "Premium Brass Door Handle",
    category: "Hardware",
    price: "₹3,499",
    originalPrice: "₹4,500",
    image: hardwareHandle,
    badge: "Bestseller",
    rating: 4.8,
    reviews: 156,
    desc: "Elegant solid brass door handle with a sleek modern design. Provides a luxurious feel and lasting durability.",
    features: ["Solid Brass", "Rust Proof", "Ergonomic Grip", "2-Year Warranty"],
  },
  {
    id: 8,
    name: "High-Security Multi-Point Lock",
    category: "Hardware",
    price: "₹5,999",
    originalPrice: "₹7,200",
    image: hardwareLock,
    badge: "Top Rated",
    rating: 4.9,
    reviews: 210,
    desc: "Advanced multi-point deadbolt lock offering maximum security for main doors. Premium silver and gold finish.",
    features: ["Multi-Point System", "Anti-Drill", "Heavy Duty", "5-Year Warranty"],
  },
  {
    id: 9,
    name: "Heavy Duty Door Hinges (Set of 3)",
    category: "Hardware",
    price: "₹1,299",
    originalPrice: "₹1,800",
    image: hardwareHinges,
    badge: "Essential",
    rating: 4.7,
    reviews: 342,
    desc: "Premium grade ball-bearing brass hinges ensuring smooth and silent door operation.",
    features: ["Ball-Bearing", "Brass Finish", "Noise-Free", "High Weight Capacity"],
  },
  {
    id: 10,
    name: "Tower Bolt & Stopper Set",
    category: "Hardware",
    price: "₹899",
    originalPrice: "₹1,200",
    image: hardwareAccessories,
    badge: "Value Pack",
    rating: 4.6,
    reviews: 98,
    desc: "Complete accessory set including a sturdy tower bolt and magnetic door stopper in matching finish.",
    features: ["Stainless Steel", "Magnetic Catch", "Easy Install", "Durable"],
  },
];

const categories = ["All", "Wooden", "Steel", "Glass", "Designer", "Laminate", "Hardware"];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setPopupOpen(true);
  };

  return (
    <>
      <style>{`
        /* ==================== PRODUCTS PAGE ==================== */
        .products-hero {
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          padding: 5rem clamp(1.5rem, 5vw, 4rem) 4rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .products-hero::before {
          content: '';
          position: absolute;
          top: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.1) 0%, transparent 70%);
          border-radius: 50%;
        }

        .products-hero h1 {
          font-family: 'Poppins', serif;
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: 800;
          color: #fff;
          margin-bottom: 16px;
          position: relative;
          animation: fadeInUp 0.6s ease;
        }

        .products-hero h1 span {
          color: #c9a84c;
        }

        .products-hero p {
          font-size: 17px;
          color: #9ca3af;
          max-width: 550px;
          margin: 0 auto;
          position: relative;
          animation: fadeInUp 0.6s ease 0.2s backwards;
        }

        /* ==================== FILTERS ==================== */
        .products-filters {
          padding: 2rem clamp(1.5rem, 5vw, 4rem) 0;
          background: #fafaf8;
        }

        .filters-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 12px 24px;
          border: 1.5px solid #e5e5e0;
          border-radius: 50px;
          background: #fff;
          font-size: 14px;
          font-weight: 600;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          font-family: 'Poppins', sans-serif;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .filter-btn:hover {
          border-color: #c9a84c;
          color: #c9a84c;
          transform: translateY(-3px);
          box-shadow: 0 4px 12px rgba(201, 168, 76, 0.1);
        }

        .filter-btn.active {
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          border-color: #c9a84c;
          box-shadow: 0 4px 16px rgba(201, 168, 76, 0.35);
          transform: translateY(-2px);
        }

        /* ==================== PRODUCT GRID ==================== */
        .products-grid-section {
          padding: 3rem clamp(1.5rem, 5vw, 4rem) 5rem;
          background: #fafaf8;
        }

        .products-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .product-card {
          background: #fff;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid #e5e5e0;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
          border-color: rgba(201, 168, 76, 0.3);
        }

        .product-img-wrap {
          position: relative;
          height: 280px;
          overflow: hidden;
          background: #f5f0e8;
        }

        .product-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .product-card:hover .product-img-wrap img {
          transform: scale(1.05);
        }

        .product-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          padding: 5px 14px;
          border-radius: 50px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          box-shadow: 0 2px 8px rgba(201, 168, 76, 0.3);
        }

        .product-rating-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 6px 12px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          font-weight: 700;
          color: #1a1a2e;
        }

        .product-rating-badge .star {
          color: #c9a84c;
        }

        .product-content {
          padding: 22px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .product-category {
          font-size: 11px;
          font-weight: 600;
          color: #c9a84c;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 8px;
        }

        .product-name {
          font-family: 'Poppins', serif;
          font-size: 20px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 10px;
        }

        .product-desc {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .product-features {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
        }

        .product-feature-tag {
          background: rgba(201, 168, 76, 0.08);
          border: 1px solid rgba(201, 168, 76, 0.15);
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11px;
          color: #a88832;
          font-weight: 500;
        }

        .product-bottom {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .product-price-block {
          display: flex;
          flex-direction: column;
        }

        .product-price {
          font-family: 'Poppins', serif;
          font-size: 24px;
          font-weight: 800;
          color: #c9a84c;
        }

        .product-original-price {
          font-size: 13px;
          color: #9ca3af;
          text-decoration: line-through;
        }

        .product-buy-btn {
          padding: 12px 24px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #c9a84c, #a88832);
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'Poppins', sans-serif;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 16px rgba(201, 168, 76, 0.3);
          white-space: nowrap;
          letter-spacing: 0.3px;
        }

        .product-buy-btn:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 8px 24px rgba(201, 168, 76, 0.45);
        }

        .product-buy-btn:active {
          transform: translateY(0);
        }

        .products-empty {
          text-align: center;
          padding: 4rem 2rem;
          grid-column: 1 / -1;
        }

        .products-empty p {
          font-size: 18px;
          color: #9ca3af;
          font-family: 'Poppins', serif;
        }

        /* ==================== RESPONSIVE ==================== */
        @media (max-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
          .product-bottom {
            flex-direction: column;
            align-items: stretch;
          }
          .product-buy-btn {
            justify-content: center;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="products-hero">
        <h1>Our Premium <span>Door Collection</span></h1>
        <p>Discover handcrafted luxury doors designed to transform your home. Each piece is a masterwork of craftsmanship.</p>
      </section>

      {/* FILTERS */}
      <div className="products-filters">
        <div className="filters-inner">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn${selectedCategory === cat ? " active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <section className="products-grid-section">
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-img-wrap">
                  <img src={product.image} alt={product.name} />
                  <span className="product-badge">{product.badge}</span>
                  <span className="product-rating-badge">
                    <Star className="w-3 h-3 text-[var(--color-accent)]" /> {product.rating}
                  </span>
                </div>
                <div className="product-content">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.desc}</p>
                  <div className="product-features">
                    {product.features.map((f) => (
                      <span key={f} className="product-feature-tag">{f}</span>
                    ))}
                  </div>
                  <div className="product-bottom">
                    <div className="product-price-block">
                      <span className="product-price">{product.price}</span>
                      <span className="product-original-price">{product.originalPrice}</span>
                    </div>
                    <button
                      className="product-buy-btn"
                      onClick={() => handleBuyNow(product)}
                      id={`buy-${product.id}`}
                    >
                      <ShoppingCart className="w-4 h-4"/> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="products-empty">
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* BUY POPUP */}
      <BuyPopup
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
        product={selectedProduct}
      />
    </>
  );
}
