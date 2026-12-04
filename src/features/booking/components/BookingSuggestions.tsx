import { PackagesSection, ProductsSection } from "@/features/home/components";
import { useItems, usePackages } from "@/hooks/useCatalog";

/**
 * Figma cart page, below the cart: "باقات صُممت لتناسب لحظتك" and
 * "منتجات الديكورات". WIRED to GET /packages and GET /items (ratings stay
 * static as elsewhere). Hidden while the catalog is empty or still loading.
 */
export function BookingSuggestions() {
  const packages = usePackages();
  const items = useItems();

  return (
    <>
      {packages.data && packages.data.cards.length > 0 && (
        <PackagesSection packages={packages.data.cards.slice(0, 8)} />
      )}
      {items.data && items.data.cards.length > 0 && (
        <ProductsSection products={items.data.cards.slice(0, 6)} />
      )}
    </>
  );
}
