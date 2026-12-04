import { Link, useParams } from "react-router";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { toEventTypeDetails } from "@/features/catalog/mappers";
import { useEventTypes, usePackages } from "@/hooks/useCatalog";
import { DetailsPageLayout } from "@/features/catalog-details/components/DetailsPageLayout";
import { RelatedEventTypes } from "../components/RelatedEventTypes";

export default function EventTypeDetailsPage() {
  const { id } = useParams();
  const eventTypes = useEventTypes();
  const packages = usePackages();

  if (!eventTypes.data) {
    return (
      <CatalogState
        loading={eventTypes.isLoading}
        error={eventTypes.isError}
        onRetry={() => void eventTypes.refetch()}
      />
    );
  }

  const eventType = eventTypes.data.find((item) => item.id === Number(id));

  if (!eventType) {
    return (
      <section className="details-container space-y-6 py-20 text-center">
        <h1 className="text-heading-2 text-heading">
          تفاصيل المناسبة غير متاحة حالياً
        </h1>
        <Link to="/event-types" className="text-primary underline">
          العودة إلى المناسبات
        </Link>
      </section>
    );
  }

  const prices = (packages.data?.cards ?? [])
    .map((item) => item.dailyPrice)
    .filter((price) => price > 0);
  const lowest = prices.length > 0 ? Math.min(...prices) : 0;

  const related = eventTypes.data
    .filter((item) => item.id !== eventType.id)
    .map((item) => ({
      id: item.id,
      name: item.name,
      description: item.tagline,
      image: item.image,
    }));

  return (
    <DetailsPageLayout
      key={eventType.id}
      details={toEventTypeDetails(eventType, lowest)}
      bookingTo={`/booking?eventTypeId=${eventType.id}`}
      related={related.length > 0 ? <RelatedEventTypes eventTypes={related} /> : null}
    />
  );
}
