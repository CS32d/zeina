import { useItems, usePackages } from "@/hooks/useCatalog";

export function useProductsPage() {
  const { data, isLoading, isError, refetch } = useItems();
  const packageQuery = usePackages();

  const packages = packageQuery.data?.entries ?? [];
  const entries = (data?.entries ?? []).map((item) => ({
    ...item,
    decorItemIds: [item.id],
    packageIds: packages
      .filter((pkg) => pkg.decorItemIds.includes(item.id))
      .map((pkg) => pkg.id),
  }));

  return { data, isLoading, isError, refetch, packages, entries };
}
