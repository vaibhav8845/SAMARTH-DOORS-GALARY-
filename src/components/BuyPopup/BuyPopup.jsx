import { useState, useEffect } from "react";
import { User, Phone, MapPin, MessageCircle, Lock, Zap, Truck, CheckCircle, X } from "lucide-react";

export default function BuyPopup({ isOpen, onClose, product }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [locationDetecting, setLocationDetecting] = useState(false);

  // Auto-detect exact location
  useEffect(() => {
    if (isOpen && !formData.location) {
      if (navigator.geolocation) {
        setLocationDetecting(true);
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
              );
              const data = await res.json();
              // use exact full address display_name
              const exactLocation = data.display_name || "";
              setFormData((prev) => ({ ...prev, location: exactLocation }));
              setLocationDetecting(false);
            } catch {
              setLocationDetecting(false);
            }
          },
          () => {
            setLocationDetecting(false);
          }
        );
      }
    }
  }, [isOpen]);

  // Reset form when popup opens
  useEffect(() => {
    if (isOpen) {
      setFormData({ name: "", phone: "", location: "" });
      setErrors({});
      setSending(false);
    }
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(formData.phone.trim()))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);

    // Build WhatsApp message
    const productName = product?.name || "Door Product";
    const productPrice = product?.price || "N/A";

    const message = `🚪 *New Order Inquiry*
*Samarth Doors Galary*

━━━━━━━━━━━━━━━━━━
📦 *Product Details*
• Item: ${productName}
• Price: ${productPrice}
━━━━━━━━━━━━━━━━━━
    
👤 *Customer Details*
• Name: ${formData.name.trim()}
• Phone: ${formData.phone.trim()}
• City: ${formData.location.trim()}

⏰ *Date/Time:* ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} | ${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
━━━━━━━━━━━━━━━━━━

_Sent from Samarth Doors Website_`;

    const whatsappNumber = "919579652937";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");

    setTimeout(() => {
      setSending(false);
      onClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .popup-overlay {
          position: fixed;
          inset: 0;
          background: rgba(26, 26, 46, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          animation: fadeIn 0.25s ease;
        }

        .popup-card {
          background: #fff;
          border-radius: 20px;
          width: 100%;
          max-width: 460px;
          max-height: 95vh;
          overflow-y: auto;
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
          animation: scaleIn 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          position: relative;
        }
        
        .popup-card::-webkit-scrollbar {
          width: 6px;
        }
        .popup-card::-webkit-scrollbar-thumb {
          background: #e5e5e0;
          border-radius: 10px;
        }

        .popup-header {
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          padding: 24px;
          position: relative;
          overflow: hidden;
        }

        .popup-header::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 150px;
          height: 150px;
          background: radial-gradient(circle, rgba(201, 168, 76, 0.2) 0%, transparent 70%);
          border-radius: 50%;
        }

        .popup-header h2 {
          font-family: 'Poppins', serif;
          color: #fff;
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 4px;
          position: relative;
        }

        .popup-header p {
          color: #c9a84c;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.5px;
          position: relative;
        }

        .popup-product-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(201, 168, 76, 0.15);
          border: 1px solid rgba(201, 168, 76, 0.3);
          border-radius: 8px;
          padding: 8px 12px;
          margin-top: 12px;
          position: relative;
          max-width: 100%;
        }

        .popup-product-tag span {
          font-size: 13px;
          color: #e4cc7a;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .popup-product-tag .tag-price {
          color: #c9a84c;
          font-weight: 700;
        }

        .popup-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 32px;
          height: 32px;
          border: none;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: #fff;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .popup-close:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: rotate(90deg);
        }

        .popup-form {
          padding: 24px;
        }

        .popup-field {
          margin-bottom: 16px;
        }

        .popup-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #1a1a2e;
          margin-bottom: 6px;
          letter-spacing: 0.3px;
        }

        .popup-field label .required {
          color: #ef4444;
          margin-left: 2px;
        }

        .popup-input-wrap {
          position: relative;
        }

        .popup-input-wrap .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .popup-input {
          width: 100%;
          padding: 12px 14px 12px 40px;
          border: 1.5px solid #e5e5e0;
          border-radius: 10px;
          font-size: 14px;
          font-family: 'Poppins', sans-serif;
          color: #1a1a2e;
          background: #fafaf8;
          transition: all 0.2s;
          outline: none;
        }

        .popup-input:focus {
          border-color: #c9a84c;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(201, 168, 76, 0.1);
        }

        .popup-input.error {
          border-color: #ef4444;
        }

        .popup-error {
          color: #ef4444;
          font-size: 12px;
          margin-top: 5px;
          font-weight: 500;
        }

        .popup-location-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #16a34a;
          margin-top: 6px;
          font-weight: 500;
        }
        
        .detecting-text {
          color: #c9a84c; 
        }

        .popup-submit {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #25D366, #128C7E);
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          font-family: 'Poppins', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
          margin-top: 8px;
        }

        .popup-submit:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
        }

        .popup-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .popup-trust {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px 16px;
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid #f3f4f6;
        }

        .popup-trust span {
          font-size: 11px;
          color: #6b7280;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.92) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        /* Responsive Fixes */
        @media (max-width: 480px) {
          .popup-card {
            border-radius: 16px;
            max-height: 90vh;
          }
          .popup-header {
            padding: 20px 16px;
          }
          .popup-form {
            padding: 16px;
          }
          .popup-product-tag {
            padding: 6px 10px;
          }
        }
      `}</style>

      <div className="popup-overlay" onClick={onClose}>
        <div className="popup-card" onClick={(e) => e.stopPropagation()}>
          <div className="popup-header">
            <button className="popup-close" onClick={onClose}><X className="w-5 h-5"/></button>
            <h2>Order Inquiry</h2>
            <p>Instant quote on WhatsApp</p>
            {product && (
              <div className="popup-product-tag">
                <span className="truncate">🚪 {product.name}</span>
                <span className="tag-price">• {product.price}</span>
              </div>
            )}
          </div>

          <form className="popup-form" onSubmit={handleSubmit}>
            <div className="popup-field">
              <label>Full Name <span className="required">*</span></label>
              <div className="popup-input-wrap">
                <span className="input-icon"><User className="w-4 h-4"/></span>
                <input
                  type="text"
                  className={`popup-input${errors.name ? " error" : ""}`}
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              {errors.name && <p className="popup-error">{errors.name}</p>}
            </div>

            <div className="popup-field">
              <label>Phone Number <span className="required">*</span></label>
              <div className="popup-input-wrap">
                <span className="input-icon"><Phone className="w-4 h-4"/></span>
                <input
                  type="tel"
                  className={`popup-input${errors.phone ? " error" : ""}`}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })
                  }
                />
              </div>
              {errors.phone && <p className="popup-error">{errors.phone}</p>}
            </div>

            <div className="popup-field">
              <label>Exact Location <span className="required">*</span></label>
              <div className="popup-input-wrap">
                <span className="input-icon"><MapPin className="w-4 h-4"/></span>
                <textarea
                  className={`popup-input${errors.location ? " error" : ""}`}
                  placeholder="Fetching exact location or type here..."
                  value={formData.location}
                  rows={2}
                  style={{resize: 'none'}}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
              {errors.location && <p className="popup-error">{errors.location}</p>}
              {locationDetecting && <p className="popup-location-badge detecting-text"><Zap className="w-3 h-3"/> Detecting accurate location...</p>}
              {formData.location && !errors.location && !locationDetecting && (
                <p className="popup-location-badge"><CheckCircle className="w-3 h-3"/> Exact Location Added</p>
              )}
            </div>

            <button type="submit" className="popup-submit" disabled={sending}>
              <span className="wa-icon"><MessageCircle className="w-5 h-5"/></span>
              {sending ? "Opening WhatsApp..." : "Send Order on WhatsApp"}
            </button>

            <div className="popup-trust">
              <span><Lock className="w-3 h-3"/> Secure</span>
              <span><Zap className="w-3 h-3"/> Fast Reply</span>
              <span><Truck className="w-3 h-3"/> Delivery</span>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
