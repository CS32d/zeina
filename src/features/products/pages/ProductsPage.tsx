import { CatalogState } from "@/features/catalog/components/CatalogState";
import { PackageCatalog } from "@/features/package-catalog/components/PackageCatalog";

import "../styles/products.css";

import { useProductsPage } from "../hooks/useProductsPage";

export default function ProductsPage() {
  const { data, isLoading, isError, refetch, packages, entries } = useProductsPage();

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
      packages={entries}
      productOptions={{
        packages: packages.map(({ id, name }) => ({ id, name })),
        items: entries.map(({ id, name }) => ({ id, name })),
        hasDates: entries.some((item) => Boolean(item.createdAt)),
      }}
      eventTypes={[]}
      initialEventTypeId={null}
      heading="منتجات الديكور"
      variant="products"
    />
  );
}
