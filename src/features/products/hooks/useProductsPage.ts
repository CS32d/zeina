import { useItems, usePackages } from "@/hooks/useCatalog";
import type { CatalogServerQuery } from "@/types/catalog.types";

/**
 * `query` (search + sort) goes to GET /items. The filter lists (packages and
 * decor items) always come from the full lists so they do not shrink while
 * the user searches.
 */
export function useProductsPage(query?: CatalogServerQuery) {
  const { data, isLoading, isError, refetch } = useItems(query);
  const allItems = useItems();
  const packageQuery = usePackages();

  const packages = packageQuery.data?.entries ?? [];
  const entries = (data?.entries ?? []).map((item) => ({
    ...item,
    decorItemIds: [item.id],
    packageIds: packages
      .filter((pkg) => pkg.decorItemIds.includes(item.id))
      .map((pkg) => pkg.id),
  }));

  return {
    data,
    isLoading,
    isError,
    refetch,
    packages,
    entries,
    optionItems: allItems.data?.entries ?? entries,
  };
}
