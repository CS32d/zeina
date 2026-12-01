import { motion, useReducedMotion } from "motion/react";
import type { OccasionFeature } from "../types/occasion.types";

interface OccasionIncludesProps {
  features: OccasionFeature[];
}

export function OccasionIncludes({
  features,
}: OccasionIncludesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="occasion-container occasion-includes">
      <div className="occasion-includes-panel">

        <header className="space-y-2">
          <h2 className="occasion-includes-title">
            ماذا تشمل هذه المناسبة
          </h2>

          <p className="occasion-includes-subtitle">
            تجهيز كامل ومفصل بدقة متناهية لضمان راحة بالك التامة
          </p>
        </header>

        <div className="occasion-feature-list">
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
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.2),
              }}
              className="occasion-feature"
            >
              <h3 className="occasion-feature-title">
                {feature.title}
              </h3>

              <p className="occasion-feature-description">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
