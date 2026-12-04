import { useSearchParams } from "react-router";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { useEventTypes, usePackages } from "@/hooks/useCatalog";
import { PackageCatalog } from "../components/PackageCatalog";

export default function ThemesPage() {
  const [searchParams] = useSearchParams();
  const packages = usePackages();
  const eventTypes = useEventTypes();
  const eventTypeParam = Number(searchParams.get("eventType"));

  const initialEventTypeId =
    Number.isNaN(eventTypeParam) || eventTypeParam === 0
      ? null
      : eventTypeParam;

  if (!packages.data) {
    return (
      <CatalogState
        loading={packages.isLoading}
        error={packages.isError}
        onRetry={() => void packages.refetch()}
      />
    );
  }

  return (
    <PackageCatalog
      key={initialEventTypeId ?? "all"}
      packages={packages.data.entries}
      eventTypes={eventTypes.data ?? []}
      initialEventTypeId={initialEventTypeId}
    />
  );
}
