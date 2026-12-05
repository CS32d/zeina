import { useState } from "react";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { PackageCatalog } from "@/features/package-catalog/components/PackageCatalog";

import "../styles/products.css";

import type { CatalogServerQuery } from "@/types/catalog.types";

import { useProductsPage } from "../hooks/useProductsPage";

export default function ProductsPage() {
  const [serverQuery, setServerQuery] = useState<CatalogServerQuery>({});
  const { data, isLoading, isError, refetch, packages, entries, optionItems } =
    useProductsPage(serverQuery);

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
        items: optionItems.map(({ id, name }) => ({ id, name })),
        hasDates: entries.some((item) => Boolean(item.createdAt)),
      }}
      onServerQuery={setServerQuery}
      eventTypes={[]}
      initialEventTypeId={null}
      heading="منتجات الديكور"
      variant="products"
    />
  );
}
