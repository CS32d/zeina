import { ScrollReveal } from "@/components/common/ScrollReveal";
import { useEventTypes, useItems, usePackages } from "@/hooks/useCatalog";
import {
  GallerySection,
  HeroSection,
  OccasionsSection,
  PackagesSection,
  ProductsSection,
} from "../components";


export default function HomePage() {
  const eventTypes = useEventTypes();
  const packages = usePackages();
  const items = useItems();

  return (
    <>
      <HeroSection />
      {eventTypes.data && eventTypes.data.length > 0 && (
        <ScrollReveal>
          <OccasionsSection occasions={eventTypes.data} />
        </ScrollReveal>
      )}
      {packages.data && packages.data.cards.length > 0 && (
        <ScrollReveal>
          <PackagesSection packages={packages.data.cards.slice(0, 8)} />
        </ScrollReveal>
      )}
      {items.data && items.data.cards.length > 0 && (
        <ScrollReveal>
          <ProductsSection products={items.data.cards.slice(0, 8)} />
        </ScrollReveal>
      )}
      <ScrollReveal>
        <GallerySection />
      </ScrollReveal>
    </>
  );
}
