import { CatalogState } from "@/features/catalog/components/CatalogState";
import { PackageCatalog } from "@/features/themes/components/PackageCatalog";
import { useEventTypes, usePackages } from "@/hooks/useCatalog";

export default function PackagesPage() {
  const packages = usePackages();
  const eventTypes = useEventTypes();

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
      packages={packages.data.entries}
      eventTypes={eventTypes.data ?? []}
      initialEventTypeId={null}
      heading="الباقات"
    />
  );
}
