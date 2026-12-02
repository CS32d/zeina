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
        <OccasionsSection />
      </ScrollReveal>
      <ScrollReveal>
        <PackagesSection />
      </ScrollReveal>
      <ScrollReveal>
        <ProductsSection />
      </ScrollReveal>
      <ScrollReveal>
        <GallerySection />
      </ScrollReveal>
    </>
  );
}
