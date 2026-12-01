import { useSearchParams } from "react-router";

import { DealCard } from "@/features/home/components";
import { SearchInput } from "@/components/ui";
import { themeEventTypes, themePackages } from "@/mocks/themes";
import floralCorner from "@/assets/home/decor-floral-corner.webp";
import { ThemesFilters } from "../components";
import { useThemeFilters } from "../hooks/useThemeFilters";

/**
 * Occasion details + search page.
 * Reached from the home page occasion cards: /themes?eventType=<id>
 */
export default function ThemesPage() {
  const [searchParams] = useSearchParams();
  const eventTypeParam = Number(searchParams.get("eventType"));
  const initialEventTypeId = Number.isNaN(eventTypeParam) || eventTypeParam === 0
    ? null
    : eventTypeParam;

  const { draft, applied, search, results, setSearch, updateDraft, apply, clear } =
    useThemeFilters(themePackages, initialEventTypeId);

  const eventType = themeEventTypes.find((type) => type.id === applied.eventTypeId);
  const title = eventType ? `مناسبات ${eventType.name}` : "كل المناسبات";

  return (
    <div className="relative overflow-hidden pb-24">
      {/* Decorative florals */}
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 inset-e-0 w-40 select-none sm:w-52 lg:w-64"
      />
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 inset-s-0 hidden w-40 -scale-x-100 select-none lg:block"
      />
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[420px] -inset-e-24 hidden w-64 rotate-[200deg] select-none lg:block"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pt-16 lg:pt-24">
        <div className="flex justify-center">
          <SearchInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            wrapperClassName="max-w-lg"
          />
        </div>

        <h1 className="text-4xl font-semibold text-gray-900 lg:text-6xl">
          {title}
        </h1>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <ThemesFilters
            filters={draft}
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
                  badge={item.badge}
                  features={item.features}
                  price={item.dailyPrice}
                  rating={item.rating}
                  reviewsCount={item.reviewsCount}
                  to={`/packages/${item.id}`}
                  imageClassName="aspect-[15/8]"
                  mediaClassName=""
                  className="border border-border shadow-none"
                />
              ))}
            </div>
          ) : (
            <p className="flex-1 py-16 text-center text-heading-4 text-ink-secondary">
              لا توجد نتائج مطابقة
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
