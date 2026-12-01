import { Link, useParams } from "react-router";

import { DetailsPageLayout } from "@/features/occasion-details/components/DetailsPageLayout";
import { getPackageDetails, getRelatedPackages } from "@/mocks/package-details";
import { RelatedPackages } from "../components/RelatedPackages";

export default function PackageDetailsPage() {
  const { id } = useParams();
  const details = getPackageDetails(Number(id));

  if (!details) {
    return (
      <section className="occasion-container space-y-6 py-20 text-center">
        <h1 className="text-heading-2 text-heading">
          تفاصيل الباقة غير متاحة
        </h1>
        <Link to="/packages" className="text-primary underline">
          العودة إلى الباقات
        </Link>
      </section>
    );
  }

  return (
    <DetailsPageLayout
      key={details.id}
      occasion={details}
      className="package-details-page"
      includesTitle="ماذا تشمل هذه الباقة"
      bookingTo={`/booking?packageId=${details.id}`}
      related={
        <RelatedPackages packages={getRelatedPackages(details.id)} />
      }
    />
  );
}
