import { motion, useReducedMotion } from "motion/react";

import { DealCard } from "@/features/home/components";
import { DetailsCarousel } from "@/features/catalog-details/components/DetailsCarousel";
import type { CatalogPackage } from "@/features/package-catalog/types";

import meadow from "@/assets/packages/related-meadow.webp";
import "../styles/package-details.css";

interface RelatedPackagesProps {
  packages: CatalogPackage[];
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

      <div className="details-container">
        <DetailsCarousel
          title="باقات مشابهة"
          subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
        >
          {packages.map((item, index) => (
            <motion.div
              key={item.id}
              className="details-carousel-card related-package-card"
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
                tags={[
                  `${item.piecesCount ?? item.decorItemIds.length} قطعة ديكور`,
                  "تركيب وتجهيز",
                  "نقل وتوصيل",
                ]}
                showRating={false}
                to={`/packages/${item.id}`}
                imageClassName="aspect-[1.2]"
                mediaClassName="related-package-media"
                className="related-package-deal border border-border shadow-none"
              />
            </motion.div>
          ))}
        </DetailsCarousel>
      </div>
    </section>
  );
}
