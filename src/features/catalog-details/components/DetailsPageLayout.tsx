import type { ComponentProps, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

import { DetailsGallery } from "./DetailsGallery";
import { DetailsInfo } from "./DetailsInfo";
import { DetailsIncludes } from "./DetailsIncludes";
import { DetailsIncludesPills } from "./DetailsIncludesPills";
import { DetailsItems } from "./DetailsItems";

import "../styles/details.css";
import "../styles/details-animations.css";
import "../styles/details-fit.css";

interface DetailsPageLayoutProps {
  details: ComponentProps<typeof DetailsInfo>["details"];
  includesTitle?: string;
  /** Product details (Figma) has no includes block: pass false there. */
  showIncludes?: boolean;
  /** Package details (Figma): sand band with one name pill per included item. */
  includesPills?: string[];
  /** Package details (Figma) replaces the items carousel with the pills band. */
  showItems?: boolean;
  /** Package details (Figma): quantity stepper passed to the booking page. */
  showQuantity?: boolean;
  bookingTo?: string;
  related: ReactNode;
  className?: string;
}

export function DetailsPageLayout({
  details,
  includesTitle,
  showIncludes = true,
  includesPills,
  showItems = true,
  showQuantity = false,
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
            <DetailsInfo
              details={details}
              bookingTo={bookingTo}
              showQuantity={showQuantity}
            />
          </motion.div>

        </div>
      </section>

      {includesPills ? (
        includesPills.length > 0 && (
          <DetailsIncludesPills items={includesPills} title={includesTitle} />
        )
      ) : (
        showIncludes &&
        details.features.length > 0 && (
          <DetailsIncludes features={details.features} title={includesTitle} />
        )
      )}

      {showItems && details.items.length > 0 && (
        <DetailsItems items={details.items} />
      )}

      {related}

    </div>
  );
}
