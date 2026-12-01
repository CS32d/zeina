import { products } from "@/mocks/home";
import { SectionHeader } from "./SectionHeader";
import { DealCard } from "./DealCard";

export function ProductsSection() {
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
            <DealCard
              key={product.id}
              title={product.name}
                description={product.description}
              image={product.imageUrl ?? ""}
              imageAlt={product.name}
              badge={product.badge}
              features={product.features}
              price={product.dailyPrice}
              rating={product.rating}
              reviewsCount={product.reviewsCount}
              to="/booking"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
