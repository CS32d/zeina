import { useEffect } from "react";
import { Link, useParams } from "react-router";

import { CatalogState } from "@/features/catalog/components/CatalogState";
import { DetailsPageLayout } from "@/features/occasion-details/components/DetailsPageLayout";
import { useItems, useProductDetails } from "@/hooks/useCatalog";

import { RelatedProducts } from "../components/RelatedProducts";
import "../styles/product-details.css";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const productId = Number(id);
  const query = useProductDetails(productId);
  const list = useItems();
  const details = query.data;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!details) {
    if (query.isError) {
      return (
        <section className="occasion-container space-y-6 py-20 text-center">
          <h1 className="text-heading-2 text-heading">
            تفاصيل المنتج غير متاحة
          </h1>

          <Link to="/products" className="text-primary underline">
            العودة إلى المنتجات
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
      occasion={details}
      className="product-details-page"
      bookingTo={`/booking?itemId=${details.id}`}
      related={<RelatedProducts products={related} />}
    />
  );
}
