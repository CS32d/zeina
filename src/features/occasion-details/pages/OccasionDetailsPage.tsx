import { Link, useParams } from "react-router";
import { occasionDetails } from "@/mocks/occasion-details";
import { DetailsPageLayout } from "../components/DetailsPageLayout";
import { RelatedOccasions } from "../components/RelatedOccasions";

export default function OccasionDetailsPage() {
  const { id } = useParams();

  if (id !== String(occasionDetails.id)) {
    return (
      <section className="occasion-container space-y-6 py-20 text-center">
        <h1 className="text-heading-2 text-heading">
          تفاصيل المناسبة غير متاحة حالياً
        </h1>
        <Link to="/themes" className="text-primary underline">
          العودة إلى المناسبات
        </Link>
      </section>
    );
  }

  return (
    <DetailsPageLayout
      occasion={occasionDetails}
      related={
        <RelatedOccasions occasions={occasionDetails.relatedOccasions} />
      }
    />
  );
}
