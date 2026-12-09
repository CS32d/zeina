import "../styles/gallery-desktop.css";
import { galleryImages } from "@/mocks/home";
import { SectionHeader } from "./SectionHeader";

/** Alternating wide/narrow spans: 2+3 then 3+2 (RTL: first item on the right) on desktop. */
const spans = [
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="scroll-mt-24 py-16 lg:py-section lg:min-h-[calc(100dvh-var(--site-header-height,6rem))] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeader
          title="من مناسباتنا"
          subtitle="استلهم تفاصيل مناسبتك"
        />

        <div className="grid gap-4 md:grid-cols-5 md:gap-6">
          {galleryImages.map((item, index) => (
            <div
              key={item.id}
              className={[
                "overflow-hidden rounded-panel",
                spans[index % spans.length],
              ].join(" ")}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-300 hover:scale-105 md:h-80 lg:h-48"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
