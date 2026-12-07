import { useRtlCarousel } from "@/hooks/useRtlCarousel";

import type { PackageData } from "../types";
import { SectionHeader } from "./SectionHeader";
import { DealCard } from "./DealCard";

import meadow from "@/assets/home/decor-meadow.webp";

interface PackagesSectionProps {
  packages: readonly PackageData[];
  /** Link of each card. Defaults to the package details page. */
  linkFor?: (pkg: PackageData) => string;
}

export function PackagesSection({
  packages,
  linkFor = (pkg) => `/packages/${pkg.id}`,
}: PackagesSectionProps) {
  const { scrollerRef, onPrev, onNext } = useRtlCarousel(320);

  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(to_left,var(--color-peach),var(--color-rose-light))] py-16 lg:py-16 lg:min-h-[calc(100dvh-var(--site-header-height,6rem))] lg:flex lg:flex-col lg:justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(5rem,12vw,10rem)] overflow-hidden select-none opacity-70"
      >
        <div
          style={{
            position: "absolute",
            left: "100%",
            top: 0,
            width: "clamp(5rem,12vw,10rem)",
            height: "100vw",
            transformOrigin: "top left",
            transform: "rotate(90deg)",
            backgroundImage: `url(${meadow})`,
            backgroundRepeat: "repeat-y",
            backgroundPosition: "right top",
            backgroundSize: "100% auto",
            animation: "none",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:max-w-[78rem]">
        <SectionHeader
          title="باقات صُممت لتناسب لحظتك"
          subtitle="لكل لحظة طابعها، ولكل احتفال تفاصيله."
          onPrev={onPrev}
          onNext={onNext}
        />

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-6 lg:gap-[1.125rem] overflow-x-auto pb-4 lg:pb-0 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="w-70 shrink-0 snap-start sm:w-75 lg:w-[21.75rem]"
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
                to={linkFor(pkg)}
                imageClassName="aspect-[6/5] lg:aspect-[2/1]"
                mediaClassName="rounded-b-[3.5rem]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
