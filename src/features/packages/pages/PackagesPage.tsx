import { PackageCatalog } from "@/features/themes/components/PackageCatalog";
import { themePackages } from "@/mocks/themes";

export default function PackagesPage() {
  return (
    <PackageCatalog
      packages={themePackages}
      initialEventTypeId={null}
      heading="الباقات"
    />
  );
}
