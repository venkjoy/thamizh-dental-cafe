import { useState, useEffect, useCallback } from "react";
import { Menu, X, Phone } from "lucide-react";

const WHATSAPP =
  "https://wa.me/919884105711?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment.";
const PHONE_HREF = "tel:+917550055403";

const links = [
  ["Our story",    "#about"],
  ["Treatments",   "#treatments"],
  ["Gallery",      "#clinic"],
  ["Testimonials", "#testimonials"],
  ["FAQs",         "#faqs"],
  ["Contact",      "#contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);

  /* Close mobile menu on Escape key */
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    },
    [open]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  /* Lock body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <a className="header-brand" href="#home" onClick={close}>
        <img
          src="/clinic-logo.png"
          alt="Dr. Thamizh's Dental &amp; Cosmetic Cafe logo"
          className="header-logo"
          width="48"
          height="48"
        />
        <span className="brand-text">
          <strong>DR. THAMIZH'S</strong>
          <small>DENTAL &amp; COSMETIC CAFE</small>
        </span>
      </a>

      <nav
        id="main-nav"
        className={`nav-links${open ? " is-open" : ""}`}
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={close}>
            {label}
          </a>
        ))}
        <a
          className="nav-mobile-cta"
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          onClick={close}
        >
          Enquire on WhatsApp
        </a>
      </nav>

      <div className="header-actions">
        <a className="header-phone" href={PHONE_HREF}>
          <Phone size={16} />
          <span>Call the clinic</span>
        </a>
        <a
          className="premium-pill"
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
        >
          Book a visit 
        </a>
      </div>

      <button
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}
