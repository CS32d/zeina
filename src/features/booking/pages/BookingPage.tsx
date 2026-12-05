import { useSearchParams } from "react-router";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { useEventTypes, useItems, usePackages } from "@/hooks/useCatalog";

import { BookingContent } from "../components/BookingContent";
import "../styles/booking.css";

export default function BookingPage() {
  const [params] = useSearchParams();
  const eventTypes = useEventTypes();
  const packages = usePackages();
  const items = useItems();

  if (!eventTypes.data || !packages.data || !items.data) {
    return (
      <CatalogState
        loading={
          eventTypes.isLoading || packages.isLoading || items.isLoading
        }
        error={eventTypes.isError || packages.isError || items.isError}
        onRetry={() => {
          void eventTypes.refetch();
          void packages.refetch();
          void items.refetch();
        }}
      />
    );
  }

  return (
    <BookingContent
      key={params.toString()}
      params={params}
      eventTypes={eventTypes.data}
      packages={packages.data.entries}
      products={items.data.entries}
    />
  );
}
