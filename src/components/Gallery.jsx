import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

const galleryImages = [
  {
    src: "/images/clinic/reception.webp",
    alt: "Warm and welcoming reception area at Dr. Thamizh's Dental and Cosmetic Cafe",
    caption: "A warm welcome"
  },
  {
    src: "/images/clinic/treatment-room-01.webp",
    alt: "Modern dental treatment room at Dr. Thamizh's Dental and Cosmetic Cafe",
    caption: "Our treatment space"
  },
  {
    src: "/images/clinic/treatment-room-02.webp",
    alt: "Interior view of a dental treatment room at the clinic",
    caption: "Modern dental care"
  },
  {
    src: "/images/clinic/treatment-room-03.webp",
    alt: "Dental chair and clinical equipment at Dr. Thamizh's Dental and Cosmetic Cafe",
    caption: "Thoughtful interiors"
  }
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback((index) => {
    setActiveIndex((index + galleryImages.length) % galleryImages.length);
  }, []);

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  /* Keyboard navigation — ArrowLeft / ArrowRight */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft")  goTo(activeIndex - 1);
      if (e.key === "ArrowRight") goTo(activeIndex + 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, goTo]);

  const current = galleryImages[activeIndex];

  return (
    <section className="gallery-section section-pad" id="clinic">
      <Reveal>
        <SectionTitle
          eyebrow="A LOOK INSIDE"
          title={
            <>
              Come on in.
              <br />
              <em>Make yourself comfortable.</em>
            </>
          }
        >
          <p>
            A glimpse of the real spaces at Dr. Thamizh's Dental &amp; Cosmetic
            Cafe, Anna Nagar.
          </p>
        </SectionTitle>
      </Reveal>

      <div className="clinic-slider" role="region" aria-label="Clinic gallery">
        {/* Main image with crossfade */}
        <div className="clinic-slider-image">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIndex}
              src={current.src}
              alt={current.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "center"
              }}
            />
          </AnimatePresence>

          {/* Prev arrow */}
          <button
            type="button"
            className="slider-arrow slider-arrow-left"
            onClick={prev}
            aria-label="Previous clinic image"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Next arrow */}
          <button
            type="button"
            className="slider-arrow slider-arrow-right"
            onClick={next}
            aria-label="Next clinic image"
          >
            <ChevronRight size={26} />
          </button>

          {/* Caption */}
          <div className="slider-caption" aria-hidden="true">
            <span>{current.caption}</span>
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Dot indicators */}
        <div className="slider-dots" role="tablist" aria-label="Gallery slides">
          {galleryImages.map((img, i) => (
            <button
              key={img.src}
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`View ${img.caption}`}
              className={`slider-dot${i === activeIndex ? " active" : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
