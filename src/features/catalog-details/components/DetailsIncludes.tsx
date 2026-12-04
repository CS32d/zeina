import { motion, useReducedMotion } from "motion/react";
import type { DetailsFeature } from "../types/details.types";

interface DetailsIncludesProps {
  title?: string;
  features: DetailsFeature[];
}

export function DetailsIncludes({ features, title = "ماذا تشمل هذه المناسبة" }: DetailsIncludesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="details-container details-includes">
      <div className="details-includes-panel">

        <header className="space-y-2">
          <h2 className="details-includes-title">
            {title}
          </h2>

          <p className="details-includes-subtitle">
            تجهيز كامل ومفصل بدقة متناهية لضمان راحة بالك التامة
          </p>
        </header>

        <div className="details-feature-list">
          {features.map((feature, index) => (
            <motion.article
              key={feature.id}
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
              className="details-feature"
            >
              <h3 className="details-feature-title">
                {feature.title}
              </h3>

              <p className="details-feature-description">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
