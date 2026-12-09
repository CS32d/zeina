import { HeroTypewriter, HeroPetals } from "./HeroEffects";
import { Link } from "react-router";
import { motion } from "motion/react";
import heroImage from "@/assets/home/hero.jpg";
import floralCorner from "@/assets/home/decor-floral-corner.webp";
import HeroLines from "./HeroLines";
import { HeroImage } from "./HeroImage";
import "../styles/hero-fit.css";

function HeroSparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M50 0 Q55 43 100 50 Q55 57 50 100 Q45 57 0 50 Q45 43 50 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="hero-reference">
      <HeroPetals />
      <img src={floralCorner} alt="" aria-hidden="true"
        className="hero-corner hero-corner-right" />
      <img src={floralCorner} alt="" aria-hidden="true"
        className="hero-corner hero-corner-left" />

      <div dir="rtl" className="hero-reference-grid">
        <div className="hero-reference-panel">
          <HeroLines />
          <HeroSparkle className="hero-sparkle-bottom" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="hero-reference-copy"
          >
            <div className="hero-reference-heading">
              <h1><HeroTypewriter text={"نصنع لحظات تُبقى في الذاكرة ........."} delay={250} speed={42} /></h1>
              <HeroSparkle className="hero-sparkle-title" />
            </div>

            <p><HeroTypewriter text={"من أول فكرة إلى آخر تفصيلة، نرتّب احتفالك بذوق واهتمام لتعيشي اللحظة بكل تفاصيلها."} delay={2300} speed={22} /></p>

            <div className="hero-reference-actions">
              <Link to="/booking" className="hero-book">
                احجز الآن
              </Link>
              <a href="#event-types" className="hero-discover">
                اكتشف المزيد
              </a>
            </div>
          </motion.div>
        </div>

        <HeroImage
          src={heroImage}
          alt="تنسيق بالونات وقوس مزخرف لحفلة عيد ميلاد"
        />
      </div>
    </section>
  );
}

import "../styles/hero-premium.css";
