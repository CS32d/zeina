

import { useEffect, useState } from "react";

import { DealCard } from "@/features/home/components";
import { Button, SearchInput } from "@/components/ui";
import floralCorner from "@/assets/home/decor-floral-corner.webp";
import { CatalogFilters } from "./CatalogFilters";
import { CatalogPagination } from "./CatalogPagination";
import { useCatalogFilters } from "../hooks/useCatalogFilters";

import type { CatalogServerQuery } from "@/types/catalog.types";
import type {
  CatalogEventType,
  CatalogPackage,
  ProductFilterOptions,
  SortKey,
} from "../types";
import "../styles/package-catalog.css";
import "@/features/catalog/styles/catalog-fit.css";

interface PackageCatalogProps {
  packages: readonly CatalogPackage[];
  eventTypes: readonly CatalogEventType[];
  initialEventTypeId: number | null;
  heading?: string;
  variant?: "packages" | "products";
  productOptions?: ProductFilterOptions;
  /**
   * Called with the filters the API supports (search text, debounced, and the
   * applied sort). The page sends them to GET /items or GET /packages.
   * Price, event type, package, item and color stay client-side.
   */
  onServerQuery?: (query: CatalogServerQuery) => void;
}

/** Sort chips shown. Packages: "mostBooked" is shown but disabled (no API sort or data). */
function sortKeysFor(variant: "packages" | "products"): SortKey[] {
  return variant === "products" ? ["newest", "mostBooked"] : ["newest", "mostBooked"];
}

/** "newest" is disabled when the API sends no createdAt. */
function disabledSortKeys(
  variant: "packages" | "products",
  packages: readonly CatalogPackage[],
): SortKey[] {
  const keys: SortKey[] = variant === "packages" ? ["mostBooked"] : [];

  /* Products sort on the server, so "newest" needs no createdAt here. */
  if (variant === "packages" && !packages.some((item) => Boolean(item.createdAt))) keys.push("newest");

  return keys;
}

/* Figma: 9 cards per page, paginated client-side over the filtered list. */
const PAGE_SIZE = 9;

/** Tags row of the catalog card (Figma): pieces count + two static services. */
function catalogTags(item: CatalogPackage, variant: "packages" | "products"): string[] {
  const pieces = variant === "packages" ? (item.piecesCount ?? item.decorItemIds.length) : 1;

  return [`${pieces} قطعة ديكور`, "تركيب وتجهيز", "نقل وتوصيل"];
}

export function PackageCatalog({
  packages,
  eventTypes,
  heading,
  variant = "packages",
  onServerQuery,
}: PackageCatalogProps) {
  const { draft, applied, search, results, setSearch, updateDraft, apply, clear } =
    useCatalogFilters(packages, null, "newest");

  const [page, setPage] = useState(1);

  /* Filters and live search change the result list: back to page 1. */
  const resetPage = (callback: () => void) => () => {
    setPage(1);
    callback();
  };

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedResults = results.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const appliedSort = applied.sort;

  useEffect(() => {
    if (!onServerQuery) return;

    const timer = window.setTimeout(() => {
      onServerQuery({
        search: search.trim() || undefined,
        /* GET /items sort: "newest" or "mostRequested" ("الأكثر حجزا"). */
        sort:
          variant !== "products"
            ? undefined
            : appliedSort === "mostBooked"
              ? "mostRequested"
              : "newest",
      });
    }, 400);

    return () => window.clearTimeout(timer);
  }, [onServerQuery, search, appliedSort, variant]);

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
        className="catalog-flower pointer-events-none absolute top-105 -inset-e-24 hidden w-64 rotate-200 select-none lg:block"
      />

      <div className="catalog-fit-head relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pt-16 lg:gap-6 lg:pt-10">
        <div className="flex justify-center">
          <SearchInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            label={variant === "products" ? "بحث عن منتج" : "بحث عن باقة"}
            placeholder={variant === "products" ? "ابحث عن منتج" : "ابحث عن باقة"}
            wrapperClassName="max-w-lg"
          />
        </div>

        <h1 className="catalog-fit-list-title text-4xl font-semibold text-gray-900 lg:text-6xl">
          {title}
        </h1>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-5">
          <CatalogFilters
            filters={draft}
            sortKeys={sortKeysFor(variant)}
            disabledSortKeys={disabledSortKeys(variant, packages)}
            onChange={updateDraft}
            onApply={resetPage(apply)}
            onClear={resetPage(clear)}
          />

          {results.length > 0 ? (
            <div className="flex-1">
              <div className="grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
                {pagedResults.map((item) => (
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
                    tags={catalogTags(item, variant)}
                    showRating={false}
                    homeLookBelowLg
                    imageClassName="aspect-square"
                    mediaClassName="catalog-card-media rounded-b-[3.5rem] lg:rounded-none"
                    className="catalog-card shadow-sm lg:border lg:border-border lg:shadow-none"
                  />
                ))}
              </div>

              <CatalogPagination
                page={safePage}
                totalPages={totalPages}
                onChange={setPage}
              />
            </div>
          ) : (
            <div
              className="flex flex-1 flex-col items-center gap-5 py-16 text-center"
              role="status"
            >
              <h2 className="text-heading-3 text-primary">
                لا توجد نتائج مطابقة
              </h2>
              <p className=" text-ink-secondary">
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
