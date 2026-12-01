import { useLayoutEffect, useRef } from "react";

import { packages } from "@/mocks/home";
import { SectionHeader } from "./SectionHeader";
import { DealCard } from "./DealCard";

import meadow from "@/assets/home/decor-meadow.webp";

export function PackagesSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Always start at the RTL start edge (first card on the right).
  useLayoutEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollLeft = 0;
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    scrollerRef.current?.scrollBy({
      left: direction * -320,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(to_left,var(--color-peach),var(--color-rose-light))] py-16 lg:py-section"
    >
      <img
        src={meadow}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-s-0 h-2/3 select-none object-cover opacity-70"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6">
        <SectionHeader
          title="باقات صُممت لتناسب لحظاتك"
          subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
          onPrev={() => scrollByCard(-1)}
          onNext={() => scrollByCard(1)}
        />

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="w-70 shrink-0 snap-start sm:w-75"
            >
              <DealCard
                title={pkg.name}
                description={pkg.description}
                image={pkg.imageUrl ?? ""}
                imageAlt={pkg.name}
                badge={pkg.badge}
                features={pkg.features}
                price={pkg.dailyPrice}
                rating={pkg.rating}
                reviewsCount={pkg.reviewsCount}
                to="/booking"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
