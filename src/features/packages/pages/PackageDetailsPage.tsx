import { Link, useParams } from "react-router";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { DetailsPageLayout } from "@/features/catalog-details/components/DetailsPageLayout";
import { useItems, usePackageDetails, usePackages } from "@/hooks/useCatalog";
import { RelatedPackages } from "../components/RelatedPackages";

export default function PackageDetailsPage() {
  const { id } = useParams();
  const query = usePackageDetails(Number(id));
  const list = usePackages();
  const items = useItems();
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

  /* GET /packages/{id} lists each item as { itemId, name, quantity } with no image,
     so the item images come from GET /items (matched by itemId). */
  const imageById = new Map(
    (items.data?.cards ?? []).map((card) => [card.id, card.imageUrl] as const),
  );
  const withImages = {
    ...details,
    items: details.items.map((item) => ({
      ...item,
      image: item.image ?? imageById.get(item.id) ?? undefined,
    })),
  };

  const related = (list.data?.entries ?? [])
    .filter((item) => item.id !== details.id)
    .slice(0, 6);

  return (
    <DetailsPageLayout
      key={details.id}
      details={withImages}
      className="package-details-page"
      includesTitle="ماذا تشمل هذه الباقة"
      includesPills={withImages.items.map((item) => item.name)}
      showItems={false}
      showQuantity
      bookingTo={`/booking?packageId=${details.id}`}
      related={<RelatedPackages packages={related} />}
    />
  );
}
