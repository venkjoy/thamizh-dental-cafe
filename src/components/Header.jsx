import { useState } from "react";
import { Menu, X, Instagram, Phone } from "lucide-react";

const links = [
  ["Our story", "#about"],
  ["Treatments", "#treatments"],
  ["The clinic", "#clinic"],
  ["FAQs", "#faqs"],
  ["Contact", "#contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
     <a className="header-brand" href="#home">
  <img
    src="/clinic-logo.png"
    alt="Dr. Thamizh's Dental & Cosmetic Cafe logo"
    className="header-logo"
  />

  <span>
    <strong>DR. THAMIZH'S</strong>
    
    <small> DENTAL & COSMETIC CAFE  </small>
  </span>
</a>
      <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-mobile-cta" href="https://wa.me/919884105711?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment." target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
      </nav>
      <div className="header-actions">
        <a className="header-phone" href="tel:+917550055403"><Phone size={16}/> <span>Call the clinic</span></a>
        <a className="header-cta" href="https://wa.me/919884105711?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment." target="_blank" rel="noreferrer">Book a visit <span>↗</span></a>
      </div>
      <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </header>
  );
}