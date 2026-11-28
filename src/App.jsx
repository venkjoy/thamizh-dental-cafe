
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
  Coffee
} from "lucide-react";

import Header from "./components/Header.jsx";
import Reveal from "./components/Reveal.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import Gallery from "./components/Gallery.jsx";

const PHONE = "+917550055403";

const WHATSAPP =
  "https://wa.me/919884105711?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment.";

const INSTA = "https://www.instagram.com/dr.thamizhsdental/";

const treatments = [
  ["General Dentistry", "Everyday dental care, check-ups and support for a healthy smile.", "01"],
  ["Cosmetic Dentistry", "Aesthetic dental options designed around your smile goals.", "02"],
  ["Dental Implants", "Explore tooth-replacement options with a personalised consultation.", "03"],
  ["Orthodontics", "Teeth-straightening options, including braces and clear aligners.", "04"],
  ["Paediatric Dentistry", "Thoughtful dental care for children and growing smiles.", "05"],
  ["Periodontics", "Care focused on gum health and supporting structures.", "06"],
  ["Endodontics", "Treatment options for the inner tissues of the tooth, including root canal care.", "07"],
  ["Oral Surgery", "Consultation for extractions, wisdom teeth and other oral surgery needs.", "08"],
  ["Dental & Facial Aesthetics", "Aesthetic treatment options discussed with individual assessment.", "09"]
];

const faqs = [
  [
    "Where is Dr. Thamizh's Dental & Cosmetic Cafe located?",
    "The clinic is listed at AB 61, Anna Nagar, Chennai – 600 040. Please contact the clinic to confirm directions before your visit."
  ],
  [
    "How can I book an appointment?",
    "You can call +91 75500 55403 or send an enquiry through WhatsApp at +91 98841 05711."
  ],
  [
    "What treatments can I enquire about?",
    "The clinic's shared service information lists general dentistry, cosmetic dentistry, dental implants, orthodontics, paediatric dentistry, periodontics, endodontics, oral surgery, and dental and facial aesthetics. Suitability is determined during a clinical consultation."
  ],
  [
    "Who leads the clinic?",
    "The clinic's supplied profile identifies Dr. Thamizh as its lead dentist and states that he was formerly Dean of Sri Ramachandra Dental College & Hospital. Please confirm the published professional profile with the clinic."
  ],
  [
    "Do I need a consultation before choosing a treatment?",
    "A consultation allows the dental team to understand your needs and discuss appropriate options. Treatment recommendations depend on an individual clinical assessment."
  ]
];

function App() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <>
      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div
            className="hero-image"
            role="img"
            aria-label="Reception at Dr. Thamizh's Dental and Cosmetic Cafe"
          >
            <img
              src="/images/clinic/reception.webp"
              alt="Warm, welcoming reception at Dr. Thamizh's Dental and Cosmetic Cafe"
              fetchPriority="high"
            />
          </div>

          <div className="hero-shade" />

          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">
              <span /> A DIFFERENT KIND OF DENTAL EXPERIENCE
            </p>

            <h1>
              Your favourite spot
              <br />
              <em>for a smile makeover.</em>
            </h1>

            <p className="hero-copy">
              Expert dental care, a welcoming atmosphere, and a little touch
              of cosmetic magic — all in one place.
            </p>

            <div className="hero-actions">
              <a
                className="button button-cream"
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
              >
                Begin your smile journey <ArrowUpRight size={18} />
              </a>

              <a className="text-link light-link" href="#about">
                Discover our story <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>ANNA NAGAR · CHENNAI</span>
            <span>SMILE · HEALTH · BEAUTY</span>
          </div>

          <div className="hero-seal">
            <span>CARE WITH</span>
            <b>♡</b>
            <span>CONFIDENCE</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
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
                  Welcome to Dr. Thamizh’s Dental & Cosmetic Cafe — where
                  smiles are served fresh, confidence is always on the menu,
                  and expert dental care comes with a whole lot of good vibes.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <p>
                  We’re not your typical dental clinic. We’re your go-to
                  destination for everything smiles — from a little dental
                  TLC to a complete smile glow-up.
                </p>

                <p>
                  Behind every great smile is over 30 years of expertise.
                  Led by Dr. Thamizh, Former Dean of Sri Ramachandra Dental
                  College & Hospital, we bring together years of clinical
                  excellence, precision and a passion for creating beautiful,
                  healthy smiles.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <div className="cafe-menu">
                <div>
                  <Coffee />
                  <span>A fresh dose of dental care</span>
                </div>

                <div>
                  <span className="tooth-symbol">✳</span>
                  <span>A menu full of healthy smiles</span>
                </div>

                <div>
                  <Sparkles />
                  <span>A little touch of cosmetic magic</span>
                </div>

                <div>
                  <Heart />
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

        {/* DOCTOR SECTION */}
        <section className="doctor-section">
          <div className="doctor-photo">
            <img
              src="/images/clinic/dr-thamizh-consultation-4k.webp"
              alt="Dr. Thamizh providing dental care to a patient"
              loading="lazy"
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
                Ramachandra Dental College & Hospital.
              </p>

              <p>
                We bring together clinical experience, thoughtful
                conversations and a personalised approach to every smile.
                Your care begins with listening and an understanding of what
                matters to you.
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

        {/* TREATMENTS SECTION */}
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
                treatment for you can be discussed during a personal dental
                consultation.
              </p>
            </SectionTitle>
          </Reveal>

          <div className="treatment-grid">
            {treatments.map(([name, desc, number], i) => (
              <Reveal key={name} delay={(i % 3) * 0.06}>
                <article className="treatment-card">
                  <div className="treatment-top">
                    <span>{number}</span>
                    <ArrowUpRight size={19} />
                  </div>

                  <h3>{name}</h3>
                  <p>{desc}</p>

                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Enquire about ${name}`}
                  >
                    Enquire <ArrowRight size={15} />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CAFE DIFFERENCE SECTION */}
        <section className="values-section">
          <div className="values-image">
            <img
              src="/images/clinic/reception.webp"
              alt="Dental treatment room at Dr. Thamizh's Dental and Cosmetic Cafe"
              loading="lazy"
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
                  <span>
                    <Heart />
                  </span>
                  <section>
                    <h3>A personal approach</h3>
                    <p>
                      Care conversations shaped around your needs, questions
                      and smile goals.
                    </p>
                  </section>
                </div>

                <div>
                  <span>
                    <ShieldCheck />
                  </span>
                  <section>
                    <h3>Experience you can discuss</h3>
                    <p>
                      Meet the team and ask questions before deciding on your
                      care.
                    </p>
                  </section>
                </div>

                <div>
                  <span>
                    <Sparkles />
                  </span>
                  <section>
                    <h3>Care for health and aesthetics</h3>
                    <p>
                      Explore general and cosmetic dental options in one
                      welcoming setting.
                    </p>
                  </section>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* GALLERY COMPONENT */}
        <Gallery />

        {/* QUOTE SECTION */}
        <section className="quote-section">
          <div className="quote-mark">“</div>
          <p className="eyebrow">OUR LITTLE PROMISE</p>

          <blockquote>
            No bitter dental experiences.
            <br />
            <em>Just sweet smiles.</em>
          </blockquote>

          <span>DR. THAMIZH’S DENTAL & COSMETIC CAFE</span>
        </section>

        {/* FAQ SECTION */}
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

          <div className="faq-list">
            {faqs.map(([q, a], i) => (
              <div
                className={`faq-item ${activeFaq === i ? "active" : ""}`}
                key={q}
              >
                <button
                  aria-expanded={activeFaq === i}
                  onClick={() =>
                    setActiveFaq(activeFaq === i ? -1 : i)
                  }
                >
                  <span>{q}</span>
                  {activeFaq === i ? <Minus /> : <Plus />}
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === i && (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <div className="contact-bg" />

          <div className="contact-inner">
            <Reveal>
              <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>

              <h2 className="display-heading">
                Let’s make room
                <br />
                <em>for a brighter smile.</em>
              </h2>

              <p>
                Have a question or ready to plan a visit? Reach out to the
                clinic — we’d love to hear from you.
              </p>

              <div className="contact-actions">
                <a
                  className="button button-cream"
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} />
                  WhatsApp the clinic
                  <ArrowUpRight size={17} />
                </a>

                <a className="button button-outline" href={`tel:${PHONE}`}>
                  <Phone size={17} />
                  Call the clinic
                </a>
              </div>
            </Reveal>

            <div className="contact-details">
              <div>
                <MapPin />
                <span>
                  <b>FIND US</b>
                  AB 61, Anna Nagar
                  <br />
                  Chennai – 600 040, India
                </span>
              </div>

              <div>
                <Phone />
                <span>
                  <b>CALL</b>
                  <a href={`tel:${PHONE}`}>+91 75500 55403</a>
                </span>
              </div>

              <div>
                <MessageCircle />
                <span>
                  <b>WHATSAPP</b>
                  <a href={WHATSAPP} target="_blank" rel="noreferrer">
                    +91 98841 05711
                  </a>
                </span>
              </div>

              <div>
                <Instagram />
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
          <span className="brand-mark">✳</span>
          <span>
            <strong>DR. THAMIZH'S</strong>
            <small>DENTAL & COSMETIC CAFE</small>
          </span>
        </a>

        <p>Where great smiles are always brewing.</p>

        <div>
          <a href="#about">Our story</a>
          <a href="#treatments">Treatments</a>
          <a href="#contact">Contact</a>
          <a href={INSTA} target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={13} />
          </a>
        </div>

        <small className="copyright">
          © {new Date().getFullYear()} Dr. Thamizh’s Dental & Cosmetic Cafe.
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
        <MessageCircle size={23} />
      </a>
    </>
  );
}

export default App;
