import { Link, useParams } from "react-router";
import { motion, useReducedMotion } from "motion/react";

import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

import { occasionDetails } from "@/mocks/occasion-details";
import { OccasionGallery } from "../components/OccasionGallery";
import { OccasionInfo } from "../components/OccasionInfo";
import { OccasionIncludes } from "../components/OccasionIncludes";
import { OccasionItems } from "../components/OccasionItems";
import { RelatedOccasions } from "../components/RelatedOccasions";

import "../styles/occasion-details.css";

export default function OccasionDetailsPage() {
  const { id } = useParams();
  const reduceMotion = useReducedMotion();

  const occasion =
    id === String(occasionDetails.id)
      ? occasionDetails
      : undefined;

  if (!occasion) {
    return (
      <section className="occasion-container space-y-6 py-20 text-center">
        <h1 className="text-heading-2 text-heading">
          تفاصيل المناسبة غير متاحة حالياً
        </h1>

        <Link to="/themes" className="text-primary underline">
          العودة إلى المناسبات
        </Link>
      </section>
    );
  }

  return (
    <div className="occasion-page" dir="rtl">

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
            duration: reduceMotion ? 0 : 0.45,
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
              duration: reduceMotion ? 0 : 0.5,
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
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.15,
            }}
          >
            <OccasionInfo occasion={occasion} />
          </motion.div>

        </div>
      </section>

      <OccasionIncludes features={occasion.features} />

      <OccasionItems items={occasion.items} />

      <RelatedOccasions occasions={occasion.relatedOccasions} />

    </div>
  );
}
