import { CatalogState } from "@/features/catalog/components/CatalogState";
import { PackageCatalog } from "@/features/package-catalog/components/PackageCatalog";
import { useItems } from "@/hooks/useCatalog";

import "../styles/products.css";

export default function ProductsPage() {
  const { data, isLoading, isError, refetch } = useItems();

  if (!data) {
    return (
      <CatalogState
        loading={isLoading}
        error={isError}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <PackageCatalog
      packages={data.entries}
      eventTypes={[]}
      initialEventTypeId={null}
      heading="منتجات الديكور"
      variant="products"
    />
  );
}
