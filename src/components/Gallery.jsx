
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

const galleryImages = [
  {
    src: "/images/clinic/reception.webp",
    alt: "Reception area at Dr. Thamizh's Dental and Cosmetic Cafe",
    caption: "A warm welcome"
  },
  {
    src: "/images/clinic/treatment-room-01.webp",
    alt: "Dental treatment room at Dr. Thamizh's Dental and Cosmetic Cafe",
    caption: "Our treatment space"
  },
  {
    src: "/images/clinic/treatment-room-02.webp",
    alt: "Interior view of the dental treatment room",
    caption: "Modern dental care"
  },
  {
    src: "/images/clinic/treatment-room-03.webp",
    alt: "Dental chair and clinical equipment at the clinic",
    caption: "Thoughtful interiors"
  }
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextImage = () => {
    setActiveIndex((current) => (current + 1) % galleryImages.length);
  };

  const previousImage = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const currentImage = galleryImages[activeIndex];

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
            A glimpse of the real spaces at Dr. Thamizh’s Dental & Cosmetic
            Cafe, Anna Nagar.
          </p>
        </SectionTitle>
      </Reveal>

      <div className="clinic-slider">
        <div className="clinic-slider-image">
          <img
            key={currentImage.src}
            src={currentImage.src}
            alt={currentImage.alt}
          />

          <button
            type="button"
            className="slider-arrow slider-arrow-left"
            onClick={previousImage}
            aria-label="Previous clinic image"
          >
            <ChevronLeft size={27} />
          </button>

          <button
            type="button"
            className="slider-arrow slider-arrow-right"
            onClick={nextImage}
            aria-label="Next clinic image"
          >
            <ChevronRight size={27} />
          </button>

          <div className="slider-caption">
            <span>{currentImage.caption}</span>
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
