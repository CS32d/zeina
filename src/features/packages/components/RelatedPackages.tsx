import { motion, useReducedMotion } from "motion/react";

import { DealCard } from "@/features/home/components";
import { OccasionCarousel } from "@/features/occasion-details/components/OccasionCarousel";
import type { ThemePackage } from "@/features/themes/types";

import meadow from "@/assets/packages/related-meadow.webp";
import "../styles/package-details.css";

interface RelatedPackagesProps {
  packages: ThemePackage[];
}

export function RelatedPackages({
  packages,
}: RelatedPackagesProps) {
  const reduceMotion = useReducedMotion();

  if (!packages.length) return null;

  return (
    <section className="related-packages-section">
      <motion.img
        src={meadow}
        alt=""
        aria-hidden="true"
        className="related-packages-flower"
        initial={reduceMotion ? false : {
          opacity: 0,
          x: -60,
          y: 20,
        }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: reduceMotion ? 0 : 1.8,
          ease: "easeOut",
        }}
      />

      <div className="occasion-container">
        <OccasionCarousel
          title="باقات مشابهة"
          subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
        >
          {packages.map((item, index) => (
            <motion.div
              key={item.id}
              className="occasion-carousel-card related-package-card"
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 18,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                delay: reduceMotion ? 0 : Math.min(index * 0.07, 0.21),
              }}
            >
              <DealCard
                title={item.name}
                description={item.description}
                image={item.imageUrl ?? ""}
                badge={item.badge}
                features={item.features}
                price={item.dailyPrice}
                rating={item.rating}
                reviewsCount={item.reviewsCount}
                to={`/packages/${item.id}`}
                imageClassName="aspect-[1.2]"
                mediaClassName="related-package-media"
                className="related-package-deal border border-border shadow-none"
              />
            </motion.div>
          ))}
        </OccasionCarousel>
      </div>
    </section>
  );
}
