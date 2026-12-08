import { motion, useReducedMotion } from "motion/react";

interface DetailsIncludesPillsProps {
  title?: string;
  /** Item names only (Figma: one white pill per included item). */
  items: string[];
}

export function DetailsIncludesPills({
  items,
  title = "ماذا تشمل هذه الباقة",
}: DetailsIncludesPillsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="details-includes-band">
      <div className="details-container">
        <h2 className="details-includes-band-title">{title}</h2>

        <div className="details-includes-pills">
          {items.map((name, index) => (
            <motion.div
              key={`${name}-${index}`}
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 16,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : Math.min(index * 0.07, 0.25),
              }}
              className="details-includes-pill"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
