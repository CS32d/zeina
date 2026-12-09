import { ContactSection } from "../components/ContactSection";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { useEventTypes, useItems, usePackages } from "@/hooks/useCatalog";
import {
  AboutSection,
  GallerySection,
  HeroSection,
  EventTypesSection,
  PackagesSection,
  ProductsSection,
  ServicesSection,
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
          <EventTypesSection eventTypes={eventTypes.data} />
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
        <AboutSection />
      </ScrollReveal>
      <ScrollReveal>
        <ServicesSection />
      </ScrollReveal>
      <ScrollReveal>
        <GallerySection />
      </ScrollReveal>
      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>
    </>
  );
}
