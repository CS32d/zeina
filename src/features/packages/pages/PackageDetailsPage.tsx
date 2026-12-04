import { Link, useParams } from "react-router";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { DetailsPageLayout } from "@/features/catalog-details/components/DetailsPageLayout";
import { usePackageDetails, usePackages } from "@/hooks/useCatalog";
import { RelatedPackages } from "../components/RelatedPackages";

export default function PackageDetailsPage() {
  const { id } = useParams();
  const query = usePackageDetails(Number(id));
  const list = usePackages();
  const details = query.data;

  if (!details) {
    if (query.isError) {
      return (
        <section className="details-container space-y-6 py-20 text-center">
          <h1 className="text-heading-2 text-heading">
            تفاصيل الباقة غير متاحة
          </h1>
          <Link to="/packages" className="text-primary underline">
            العودة إلى الباقات
          </Link>
        </section>
      );
    }

    return <CatalogState loading={query.isLoading} error={false} />;
  }

  const related = (list.data?.entries ?? [])
    .filter((item) => item.id !== details.id)
    .slice(0, 6);

  return (
    <DetailsPageLayout
      key={details.id}
      details={details}
      className="package-details-page"
      includesTitle="ماذا تشمل هذه الباقة"
      bookingTo={`/booking?packageId=${details.id}`}
      related={<RelatedPackages packages={related} />}
    />
  );
}
