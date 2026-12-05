import { useState } from "react";
import { useSearchParams } from "react-router";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { PackageCatalog } from "@/features/package-catalog/components/PackageCatalog";
import { useEventTypes, usePackages } from "@/hooks/useCatalog";
import type { CatalogServerQuery } from "@/types/catalog.types";

export default function PackagesPage() {
  const [searchParams] = useSearchParams();
  const [serverQuery, setServerQuery] = useState<CatalogServerQuery>({});
  const packages = usePackages(serverQuery);
  const eventTypes = useEventTypes();
  const eventTypeParam = Number(searchParams.get("eventTypeId"));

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
      onServerQuery={setServerQuery}
    />
  );
}
