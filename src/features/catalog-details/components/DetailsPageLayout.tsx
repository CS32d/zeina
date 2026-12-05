import type { ComponentProps, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

import { DetailsGallery } from "./DetailsGallery";
import { DetailsInfo } from "./DetailsInfo";
import { DetailsIncludes } from "./DetailsIncludes";
import { DetailsItems } from "./DetailsItems";

import "../styles/details.css";
import "../styles/details-animations.css";
import "../styles/details-fit.css";

interface DetailsPageLayoutProps {
  details: ComponentProps<typeof DetailsInfo>["details"];
  includesTitle?: string;
  /** Product details (Figma) has no includes block: pass false there. */
  showIncludes?: boolean;
  bookingTo?: string;
  related: ReactNode;
  className?: string;
}

export function DetailsPageLayout({
  details,
  includesTitle,
  showIncludes = true,
  bookingTo,
  related,
  className = "",
}: DetailsPageLayoutProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`details-page ${className}`} dir="rtl">

      <img
        src={blossom}
        alt=""
        aria-hidden="true"
        className="details-flower details-flower-left"
      />

      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="details-flower details-flower-right"
      />

      <img
        src={blossom}
        alt=""
        aria-hidden="true"
        className="details-flower details-flower-side"
      />

      <section className="details-container details-hero">

        <motion.h1
          initial={reduceMotion ? false : {
            opacity: 0,
            y: 12,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="details-page-title"
        >
          {details.pageTitle}
        </motion.h1>

        <div className="details-hero-grid">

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
            <DetailsGallery
              key={details.id}
              images={details.images}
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
            <DetailsInfo details={details} bookingTo={bookingTo} />
          </motion.div>

        </div>
      </section>

      {showIncludes && details.features.length > 0 && (
        <DetailsIncludes features={details.features} title={includesTitle} />
      )}

      {details.items.length > 0 && <DetailsItems items={details.items} />}

      {related}

    </div>
  );
}
