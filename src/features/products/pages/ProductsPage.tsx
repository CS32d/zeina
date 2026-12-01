import { PackageCatalog } from "@/features/themes/components/PackageCatalog";
import { decorProducts } from "@/mocks/products";

import "../styles/products.css";

export default function ProductsPage() {
  return (
    <PackageCatalog
      packages={decorProducts}
      initialEventTypeId={null}
      heading="منتجات الديكور"
      variant="products"
    />
  );
}
