import { useEffect } from "react";
import { Link, useParams } from "react-router";

import { DetailsPageLayout } from "@/features/occasion-details/components/DetailsPageLayout";
import {
  getProductDetails,
  getRelatedProducts,
} from "@/mocks/product-details";

import { RelatedProducts } from "../components/RelatedProducts";
import "../styles/product-details.css";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const details = getProductDetails(Number(id));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!details) {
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

  return (
    <DetailsPageLayout
      key={details.id}
      occasion={details}
      className="product-details-page"
      bookingTo={`/booking?itemId=${details.id}`}
      related={
        <RelatedProducts
          products={getRelatedProducts(details.id)}
        />
      }
    />
  );
}
