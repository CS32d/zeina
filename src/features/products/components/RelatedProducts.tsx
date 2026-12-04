import { motion, useReducedMotion } from "motion/react";
import { DealCard } from "@/features/home/components";
import type { CatalogPackage } from "@/features/package-catalog/types";

interface RelatedProductsProps {
  products: CatalogPackage[];
}

export function RelatedProducts({
  products,
}: RelatedProductsProps) {
  const reduceMotion = useReducedMotion();

  if (!products.length) return null;

  return (
    <section className="related-products-section">
      <div className="details-container">
        <header className="mb-8">
          <h2 className="text-heading-2 font-bold text-primary">
            قطع مختارة للتأجير
          </h2>

          <p className="mt-2 text-body text-ink-secondary">
            قطع مختارة لمناسباتك القادمة
          </p>
        </header>

        <div className="related-products-grid">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="min-w-0"
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion
                  ? 0
                  : Math.min(index * 0.08, 0.24),
                ease: "easeOut",
              }}
            >
              <DealCard
                title={product.name}
                description={product.description}
                image={product.imageUrl ?? ""}
                badge={product.badge}
                features={product.features}
                price={product.dailyPrice}
                rating={product.rating}
                reviewsCount={product.reviewsCount}
                to={`/products/${product.id}`}
                imageClassName="aspect-square"
                mediaClassName="related-product-media"
                className="related-product-card border border-border shadow-none"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
