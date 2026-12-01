import type { ComponentProps, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

import { OccasionGallery } from "./OccasionGallery";
import { OccasionInfo } from "./OccasionInfo";
import { OccasionIncludes } from "./OccasionIncludes";
import { OccasionItems } from "./OccasionItems";

import "../styles/occasion-details.css";
import "../styles/occasion-animations.css";

interface DetailsPageLayoutProps {
  occasion: ComponentProps<typeof OccasionInfo>["occasion"];
  includesTitle?: string;
  bookingTo?: string;
  related: ReactNode;
  className?: string;
}

export function DetailsPageLayout({
  occasion,
  includesTitle,
  bookingTo,
  related,
  className = "",
}: DetailsPageLayoutProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`occasion-page ${className}`} dir="rtl">

      <img
        src={blossom}
        alt=""
        aria-hidden="true"
        className="occasion-flower occasion-flower-left"
      />

      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="occasion-flower occasion-flower-right"
      />

      <img
        src={blossom}
        alt=""
        aria-hidden="true"
        className="occasion-flower occasion-flower-side"
      />

      <section className="occasion-container occasion-hero">

        <motion.h1
          initial={reduceMotion ? false : {
            opacity: 0,
            y: 12,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="occasion-page-title"
        >
          {occasion.pageTitle}
        </motion.h1>

        <div className="occasion-hero-grid">

          <motion.div
            initial={reduceMotion ? false : {
              opacity: 0,
              y: 18,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
            }}
          >
            <OccasionGallery
              key={occasion.id}
              images={occasion.images}
            />
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : {
              opacity: 0,
              y: 18,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.15,
            }}
          >
            <OccasionInfo occasion={occasion} bookingTo={bookingTo} />
          </motion.div>

        </div>
      </section>

      {occasion.features.length > 0 && (
        <OccasionIncludes features={occasion.features} title={includesTitle} />
      )}

      {occasion.items.length > 0 && <OccasionItems items={occasion.items} />}

      {related}

    </div>
  );
}
