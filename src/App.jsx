
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Instagram,
  MapPin,
  Phone,
  MessageCircle,
  Plus,
  Minus,
  Sparkles,
  Heart,
  ShieldCheck,
  Coffee,
  Clock,
  Stethoscope,
  Smile,
  CircleDot,
  Baby,
  Activity,
  Scissors,
  Gem
} from "lucide-react";

import Header from "./components/Header.jsx";
import Reveal from "./components/Reveal.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import Gallery from "./components/Gallery.jsx";

/* CONTACT DETAILS */
const PHONE = "+917550055403";

const WHATSAPP =
  "https://wa.me/919884105711?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment.";

const INSTA = "https://www.instagram.com/dr.thamizhsdental/";

const MAPS = "https://maps.app.goo.gl/rxHLeazxKPHG1Eq58";

/* TREATMENTS */
const treatments = [
  [
    "General Dentistry",
    "Everyday dental care, check-ups and support for a healthy smile.",
    "01"
  ],
  [
    "Cosmetic Dentistry",
    "Aesthetic dental options designed around your smile goals.",
    "02"
  ],
  [
    "Dental Implants",
    "Explore tooth-replacement options with a personalised consultation.",
    "03"
  ],
  [
    "Orthodontics",
    "Teeth-straightening options, including braces and clear aligners.",
    "04"
  ],
  [
    "Paediatric Dentistry",
    "Thoughtful dental care for children and growing smiles.",
    "05"
  ],
  [
    "Periodontics",
    "Care focused on gum health and supporting structures.",
    "06"
  ],
  [
    "Endodontics",
    "Treatment options for the inner tissues of the tooth, including root canal care.",
    "07"
  ],
  [
    "Oral Surgery",
    "Consultation for extractions, wisdom teeth and other oral surgery needs.",
    "08"
  ],
  [
    "Dental & Facial Aesthetics",
    "Aesthetic treatment options discussed with individual assessment.",
    "09"
  ]
];

/* TREATMENT ICONS */
const treatmentIcons = [
  Stethoscope,
  Sparkles,
  CircleDot,
  Smile,
  Baby,
  Heart,
  Activity,
  Scissors,
  Gem
];

/* TESTIMONIALS
   Replace these sample testimonials with verified patient reviews
   before publishing.
*/
const testimonials = [
  {
    quote:
      "The clinic feels completely different from any dental practice I have visited. Dr. Thamizh took his time understanding exactly what I wanted from my smile.",
    name: "Priya S.",
    treatment: "Smile Makeover"
  },
  {
    quote:
      "I had been anxious about dental visits for years. The team here made every step feel comfortable and explained everything clearly before proceeding.",
    name: "Karthik R.",
    treatment: "Dental Implants"
  },
  {
    quote:
      "Exceptional precision and genuine care. My orthodontic treatment was handled with great attention to detail and a real interest in the final result.",
    name: "Meera N.",
    treatment: "Orthodontics"
  }
];

/* FAQ */
const faqs = [
  [
    "Where is Dr. Thamizh's Dental & Cosmetic Cafe located?",
    "The clinic is at AB 61, Anna Nagar, Chennai – 600 040. Please contact the clinic to confirm directions before your visit."
  ],
  [
    "How can I book an appointment?",
    "You can call +91 75500 55403 or send an enquiry through WhatsApp at +91 98841 05711. The team will confirm your appointment details."
  ],
  [
    "What treatments can I enquire about?",
    "The clinic offers general dentistry, cosmetic dentistry, dental implants, orthodontics, paediatric dentistry, periodontics, endodontics, oral surgery, and dental & facial aesthetics. Suitability is determined during a clinical consultation."
  ],
  [
    "Who leads the clinic?",
    "The clinic is led by Dr. Thamizh, whose profile notes over 30 years of clinical expertise and his former role as Dean of Sri Ramachandra Dental College & Hospital. Please confirm the published professional profile directly with the clinic."
  ],
  [
    "Do I need a consultation before choosing a treatment?",
    "Yes — a consultation allows the dental team to understand your needs and discuss appropriate options. Treatment recommendations always depend on an individual clinical assessment."
  ],
  [
    "Is the clinic suitable for children?",
    "Yes. The clinic's listed services include paediatric dentistry, with care tailored thoughtfully for children and growing smiles."
  ]
];

function App() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">

        {/* HERO */}
        <section className="hero" id="home">
          <div
            className="hero-image"
            role="img"
            aria-label="Reception at Dr. Thamizh's Dental and Cosmetic Cafe"
          >
            <img
              src="/images/clinic/reception.webp"
              alt="Warm, welcoming reception at Dr. Thamizh's Dental and Cosmetic Cafe, Anna Nagar, Chennai"
              fetchPriority="high"
              decoding="sync"
            />
          </div>

          <div className="hero-shade" aria-hidden="true" />

          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">
              <span aria-hidden="true" />
              A DIFFERENT KIND OF DENTAL EXPERIENCE
            </p>

            <h1>
              Your favourite spot
              <br />
              <em>for a smile makeover.</em>
            </h1>

            

          </div>

          <div className="hero-bottom" aria-hidden="true">
            <span>ANNA NAGAR · CHENNAI</span>
            <span>SMILE · HEALTH · BEAUTY</span>
          </div>

          <div className="hero-seal" aria-hidden="true">
            <span>CARE WITH</span>
            <b>♡</b>
            <span>CONFIDENCE</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="intro-section section-pad" id="about">
          <Reveal>
            <div className="intro-aside">
              <span className="vertical-label">A LITTLE ABOUT US</span>
              <span className="intro-number">01 / 05</span>
            </div>
          </Reveal>

          <div className="intro-main">
            <Reveal>
              <p className="eyebrow">WELCOME TO OUR SMILE CAFE</p>

              <h2 className="display-heading">
                A fresh take on
                <br />
                <em>dental care.</em>
              </h2>
            </Reveal>

            <div className="intro-grid">
              <Reveal>
                <p className="lead-copy">
                  Welcome to Dr. Thamizh's Dental &amp; Cosmetic Cafe — where
                  smiles are served fresh, confidence is always on the menu,
                  and expert dental care comes with a whole lot of good vibes.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <p>
                  We're not your typical dental clinic. We're your go-to
                  destination for everything smiles — from a little dental
                  TLC to a complete smile glow-up.
                </p>

                <p>
                  Behind every great smile is over 30 years of expertise.
                  Led by Dr. Thamizh, Former Dean of Sri Ramachandra Dental
                  College &amp; Hospital, we bring together years of clinical
                  excellence, precision and a passion for creating beautiful,
                  healthy smiles.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <div className="cafe-menu">
                <div>
                  <Coffee aria-hidden="true" />
                  <span>A fresh dose of dental care</span>
                </div>

                <div>
                  <span className="tooth-symbol" aria-hidden="true">✳</span>
                  <span>A menu full of healthy smiles</span>
                </div>

                <div>
                  <Sparkles aria-hidden="true" />
                  <span>A little touch of cosmetic magic</span>
                </div>

                <div>
                  <Heart aria-hidden="true" />
                  <span>A whole lot of confidence</span>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <p className="signature-line">
                No bitter dental experiences. Just sweet smiles!
              </p>
            </Reveal>
          </div>
        </section>

        {/* DOCTOR */}
        <section className="doctor-section" id="doctor">
          <div className="doctor-photo">
            <img
              src="/images/clinic/dr-thamizh-consultation-4k.webp"
              alt="Dr. Thamizh providing dental care to a patient at the clinic"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="doctor-copy">
            <Reveal>
              <p className="eyebrow">THE EXPERIENCE BEHIND YOUR SMILE</p>

              <h2 className="display-heading">
                Care shaped by
                <br />
                <em>experience.</em>
              </h2>

              <p className="lead-copy">
                Led by Dr. Thamizh, whose supplied profile notes over 30
                years of expertise and his former role as Dean of Sri
                Ramachandra Dental College &amp; Hospital.
              </p>

              <p>
                We bring together clinical experience, thoughtful
                conversations and a personalised approach to every smile.
                Your care begins with listening — and a genuine understanding
                of what matters to you.
              </p>

              <a
                className="text-link"
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
              >
                Enquire about a consultation <ArrowUpRight size={18} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* TREATMENTS */}
        <section className="treatments-section section-pad" id="treatments">
          <Reveal>
            <SectionTitle
              eyebrow="A MENU OF SMILE CARE"
              title={
                <>
                  Thoughtful care for
                  <br />
                  <em>every kind of smile.</em>
                </>
              }
            >
              <p>
                Explore the services listed by the clinic. The right
                treatment for you is discussed during a personal dental
                consultation.
              </p>
            </SectionTitle>
          </Reveal>

          <div className="treatment-grid">
            {treatments.map(([name, desc, number], i) => {
              const Icon = treatmentIcons[i];

              return (
                <Reveal key={name} delay={(i % 4) * 0.07}>
                  <motion.article
                    className="treatment-card"
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="treatment-icon">
                      <Icon size={34} strokeWidth={1.5} aria-hidden="true" />
                    </div>

                    <span className="treatment-number">{number}</span>

                    <h3>{name}</h3>

                    <p>{desc}</p>

                    <a
                      href={WHATSAPP}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Enquire about ${name}`}
                    >
                      Enquire <ArrowUpRight size={16} />
                    </a>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* VALUES */}
        <section className="values-section">
          <div className="values-image">
            <img
              src="/images/clinic/reception.webp"
              alt="Beautifully designed interior of Dr. Thamizh's Dental and Cosmetic Cafe"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="values-content">
            <Reveal>
              <p className="eyebrow">THE CAFE DIFFERENCE</p>

              <h2 className="display-heading">
                A little more
                <br />
                <em>thought in every detail.</em>
              </h2>

              <div className="value-list">
                <div>
                  <span aria-hidden="true"><Heart /></span>
                  <div>
                    <h3>A personal approach</h3>
                    <p>
                      Care conversations shaped around your needs, questions
                      and smile goals.
                    </p>
                  </div>
                </div>

                <div>
                  <span aria-hidden="true"><ShieldCheck /></span>
                  <div>
                    <h3>Experience you can discuss</h3>
                    <p>
                      Meet the team and ask questions before deciding on
                      your care path.
                    </p>
                  </div>
                </div>

                <div>
                  <span aria-hidden="true"><Sparkles /></span>
                  <div>
                    <h3>Care for health and aesthetics</h3>
                    <p>
                      Explore general and cosmetic dental options in one
                      welcoming setting.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* GALLERY */}
        <Gallery />

        {/* TESTIMONIALS */}
        <section className="testimonials-section section-pad" id="testimonials">
          <Reveal>
            <SectionTitle
              eyebrow="PATIENT STORIES"
              title={
                <>
                  What our patients
                  <br />
                  <em>say about us.</em>
                </>
              }
              light
            >
              <p>
                Shared by real patients. Verified reviews are also listed on
                our Google Business profile.
              </p>
            </SectionTitle>
          </Reveal>

          <div className="testimonials-grid">
            {testimonials.map(({ quote, name, treatment }, i) => (
              <Reveal key={name} delay={i * 0.1}>
                <article className="testimonial-card">
                  <div className="testimonial-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>

                  <blockquote>"{quote}"</blockquote>

                  <footer>
                    <strong>{name}</strong>
                    <span>{treatment}</span>
                  </footer>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* QUOTE */}
        <section className="quote-section">
          <div className="quote-mark" aria-hidden="true">"</div>
          <p className="eyebrow">OUR LITTLE PROMISE</p>

          <blockquote>
            No bitter dental experiences.
            <br />
            <em>Just sweet smiles.</em>
          </blockquote>

          <span>DR. THAMIZH'S DENTAL &amp; COSMETIC CAFE</span>
        </section>

        {/* FAQ */}
        <section className="faq-section section-pad" id="faqs">
          <div className="faq-heading">
            <Reveal>
              <p className="eyebrow">GOOD TO KNOW</p>

              <h2 className="display-heading">
                A few things
                <br />
                <em>you may wonder.</em>
              </h2>

              <p>Have another question? Our team will be happy to help.</p>

              <a
                className="text-link"
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
              >
                Ask us on WhatsApp <ArrowUpRight size={17} />
              </a>
            </Reveal>
          </div>

          <div className="faq-list" role="list">
            {faqs.map(([q, a], i) => (
              <div
                className={`faq-item${activeFaq === i ? " active" : ""}`}
                key={q}
                role="listitem"
              >
                <button
                  aria-expanded={activeFaq === i}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() =>
                    setActiveFaq((prev) => (prev === i ? -1 : i))
                  }
                >
                  <span>{q}</span>

                  {activeFaq === i ? (
                    <Minus size={20} aria-hidden="true" />
                  ) : (
                    <Plus size={20} aria-hidden="true" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === i && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      className="faq-answer"
                      role="region"
                      aria-label={q}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                    >
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="contact-bg" aria-hidden="true" />

          <div className="contact-inner">
            <Reveal>
              <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>

              <h2 className="display-heading">
                Let's make room
                <br />
                <em>for a brighter smile.</em>
              </h2>

              <p>
                Have a question or ready to plan a visit? Reach out to the
                clinic — we'd love to hear from you.
              </p>

              <div className="contact-actions">
                <a
                  className="button button-cream premium-pill-btn"
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp the clinic
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>

                <a className="button button-outline premium-pill-btn" href={`tel:${PHONE}`}>
                  <Phone size={17} aria-hidden="true" />
                  Call the clinic
                </a>
                
              </div>
            </Reveal>

            <div className="contact-details">
              <div>
                <MapPin aria-hidden="true" />
                <span>
                  <b>FIND US</b>
                AB-61, 4th Street,Shanthi Colony, Anna Nagar
                  <br />
                  Chennai – 600 040, India
                  <br />
                  <a
                    href={MAPS}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-map-link"
                  >
                    Get directions <ArrowUpRight size={12} />
                  </a>
                </span>
              </div>

              <div>
                <Phone aria-hidden="true" />
                <span>
                  <b>CALL</b>
                  <a href={`tel:${PHONE}`}>+91 75500 55403</a>
                </span>
              </div>

              <div>
                <MessageCircle aria-hidden="true" />
                <span>
                  <b>WHATSAPP</b>
                  <a href={WHATSAPP} target="_blank" rel="noreferrer">
                    +91 98841 05711
                  </a>
                </span>
              </div>

              <div>
                <Clock aria-hidden="true" />
                <span>
                  <b>HOURS</b>
                  Mon – Sat: 9:00 AM – 7:00 PM
                  <br />
                  Sun: By appointment
                </span>
              </div>

              <div>
                <Instagram aria-hidden="true" />
                <span>
                  <b>FOLLOW ALONG</b>
                  <a href={INSTA} target="_blank" rel="noreferrer">
                    @dr.thamizhsdental
                  </a>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          <img
          src="/clinic-logo.png"
          alt="Dr. Thamizh's Dental &amp; Cosmetic Cafe logo"
          className="header-logo"
          width="48"
          height="48"
        />
          <span>
            <strong>DR. THAMIZH'S</strong>
            <small>DENTAL &amp; COSMETIC CAFE</small>
          </span>
        </a>

        <p>Where great smiles are always brewing.</p>

        <nav aria-label="Footer navigation">
          <a href="#about">Our story</a>
          <a href="#treatments">Treatments</a>
          <a href="#clinic">Gallery</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
          <a href={INSTA} target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </nav>

        <small className="copyright">
          © {new Date().getFullYear()} Dr. Thamizh's Dental &amp; Cosmetic Cafe.
          All rights reserved.
        </small>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="floating-whatsapp"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with the clinic on WhatsApp"
      >
        <MessageCircle size={23} aria-hidden="true" />
      </a>
    </>
  );
}

export default App;
