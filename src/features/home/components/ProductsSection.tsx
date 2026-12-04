import type { ProductData } from "../types";
import { SectionHeader } from "./SectionHeader";
import { DealCard } from "./DealCard";

interface ProductsSectionProps {
  products: readonly ProductData[];
  /** Link of each card. Defaults to the product details page. */
  linkFor?: (product: ProductData) => string;
}

export function ProductsSection({
  products,
  linkFor = (product) => `/products/${product.id}`,
}: ProductsSectionProps) {
  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="scroll-mt-24 py-16 lg:py-section"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeader
          title="منتجات الديكورات"
          subtitle="قطع مختارة لمناسبتك القادمة"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="w-full max-w-sm">
              <DealCard
                title={product.name}
                description={product.description}
                image={product.imageUrl ?? ""}
                imageAlt={product.name}
                badge={product.badge}
                features={product.features}
                price={product.dailyPrice}
                rating={product.rating}
                reviewsCount={product.reviewsCount}
                to={linkFor(product)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
