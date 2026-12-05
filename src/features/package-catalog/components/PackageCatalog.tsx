

import { DealCard } from "@/features/home/components";
import { Button, SearchInput } from "@/components/ui";
import floralCorner from "@/assets/home/decor-floral-corner.webp";
import { CatalogFilters } from "./CatalogFilters";
import { useCatalogFilters } from "../hooks/useCatalogFilters";

import type { CatalogEventType, CatalogPackage, ProductFilterOptions } from "../types";
import "../styles/package-catalog.css";
import "@/features/catalog/styles/catalog-fit.css";

interface PackageCatalogProps {
  packages: readonly CatalogPackage[];
  eventTypes: readonly CatalogEventType[];
  initialEventTypeId: number | null;
  heading?: string;
  variant?: "packages" | "products";
  productOptions?: ProductFilterOptions;
}

export function PackageCatalog({
  packages,
  eventTypes,
  initialEventTypeId,
  heading,
  variant = "packages",
  productOptions,
}: PackageCatalogProps) {
  const { draft, applied, search, results, setSearch, updateDraft, apply, clear } =
    useCatalogFilters(packages, initialEventTypeId, variant === "products" ? "newest" : "mostBooked");

  const eventType = eventTypes.find((type) => type.id === applied.eventTypeId);
  const title = heading ?? (eventType ? `باقات ${eventType.name}` : "الباقات");

  return (
    <div className={`package-catalog catalog-${variant} relative overflow-hidden pb-24 lg:pb-14`}>
      {/* Decorative florals */}
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="catalog-flower pointer-events-none absolute -top-8 inset-e-0 w-40 select-none sm:w-52 lg:w-64"
      />
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="catalog-flower pointer-events-none absolute -top-8 inset-s-0 hidden w-40 -scale-x-100 select-none lg:block"
      />
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="catalog-flower pointer-events-none absolute top-[26.25rem] -inset-e-24 hidden w-64 rotate-[200deg] select-none lg:block"
      />

      <div className="catalog-fit-head relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pt-16 lg:gap-6 lg:pt-10">
        <div className="flex justify-center">
          <SearchInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            wrapperClassName="max-w-lg"
          />
        </div>

        <h1 className="catalog-fit-list-title text-4xl font-semibold text-gray-900 lg:text-6xl">
          {title}
        </h1>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <CatalogFilters
            filters={draft}
            eventTypes={eventTypes}
            productOptions={productOptions}
            onChange={updateDraft}
            onApply={apply}
            onClear={clear}
          />

          {results.length > 0 ? (
            <div className="grid flex-1 gap-6 sm:grid-cols-2">
              {results.map((item) => (
                <DealCard
                  key={item.id}
                  title={item.name}
                  description={item.description}
                  image={item.imageUrl ?? ""}
                  badge={variant === "products" ? undefined : item.badge}
                  features={item.features}
                  price={item.dailyPrice}
                  rating={item.rating}
                  reviewsCount={item.reviewsCount}
                  to={`/${variant}/${item.id}`}
                  imageClassName={variant === "products" ? "aspect-[3/2]" : "aspect-[15/8]"}
                  mediaClassName="catalog-card-media"
                  className="catalog-card border border-border shadow-none"
                />
              ))}
            </div>
          ) : (
            <div
              className="flex flex-1 flex-col items-center gap-5 py-16 text-center"
              role="status"
            >
              <h2 className="text-heading-3 text-primary">
                لا توجد نتائج مطابقة
              </h2>
              <p className="text-body text-ink-secondary">
                جرب تغيير كلمة البحث أو خيارات الفلترة.
              </p>
              <Button variant="secondary" onClick={clear}>
                إعادة ضبط الفلاتر
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
