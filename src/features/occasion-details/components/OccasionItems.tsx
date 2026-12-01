import { ImageIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { OccasionCarousel } from "./OccasionCarousel";
import type { OccasionItem } from "../types/occasion.types";

interface OccasionItemsProps {
  items: OccasionItem[];
}

export function OccasionItems({
  items,
}: OccasionItemsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="occasion-items-section">
      <div className="occasion-container">
        <OccasionCarousel title="القطع المستخدمة في المناسبة">
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.18),
                y: { duration: reduceMotion ? 0 : 0.4 },
              }}
              className="occasion-carousel-card occasion-item-card overflow-hidden rounded-t-[120px] bg-surface"
            >
              <div className="flex aspect-square items-center justify-center overflow-hidden bg-white p-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-ink-muted">
                    <ImageIcon size={40} aria-hidden="true" />
                    <span className="text-caption">الصورة غير متاحة</span>
                  </div>
                )}
              </div>

              <h3 className="p-4 text-center text-lg font-bold text-primary">
                {item.name}
              </h3>
            </motion.article>
          ))}
        </OccasionCarousel>
      </div>
    </div>
  );
}
