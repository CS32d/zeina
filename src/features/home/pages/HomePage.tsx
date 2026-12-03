import { occasions, packages, products } from "@/mocks/home";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import {
  GallerySection,
  HeroSection,
  OccasionsSection,
  PackagesSection,
  ProductsSection,
} from "../components";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScrollReveal>
        <OccasionsSection occasions={occasions} />
      </ScrollReveal>
      <ScrollReveal>
        <PackagesSection packages={packages} />
      </ScrollReveal>
      <ScrollReveal>
        <ProductsSection products={products} />
      </ScrollReveal>
      <ScrollReveal>
        <GallerySection />
      </ScrollReveal>
    </>
  );
}
