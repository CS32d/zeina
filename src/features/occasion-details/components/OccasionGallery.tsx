import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import type {
  OccasionImage,
} from "../types/occasion.types";

interface OccasionGalleryProps {
  images: OccasionImage[];
}

export function OccasionGallery({
  images,
}: OccasionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const activeImage = images[activeIndex];

  if (!activeImage) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-card bg-section">
        لا توجد صور متاحة
      </div>
    );
  }

  return (
    <div className="occasion-gallery">
      <div className="occasion-main-image relative overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.img
            key={activeIndex}
            src={activeImage.src}
            alt={activeImage.alt}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
            }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="occasion-thumbnails">
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              aria-label={`عرض الصورة ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={[
                "occasion-thumbnail overflow-hidden rounded-full",
                "border-2 transition-colors",
                activeIndex === index
                  ? "border-primary"
                  : "border-transparent",
              ].join(" ")}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
