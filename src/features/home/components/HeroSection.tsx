
import { Link } from "react-router";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

import heroImage from "@/assets/home/hero.jpg";
import floralCorner from "@/assets/home/decor-floral-corner.webp";
import blossomBranch from "@/assets/home/decor-blossom-branch.webp";

import HeroLines from "./HeroLines";

const primaryActionClass = [
  "inline-flex min-h-13 min-w-40 items-center justify-center",
  "rounded-control border-2 border-transparent px-4 py-3",
  "bg-primary text-button text-on-primary shadow-control",
  "transition-colors duration-200 motion-reduce:transition-none",
  "hover:bg-primary-hover active:bg-primary-active",
].join(" ");

const secondaryActionClass = [
  "inline-flex min-h-13 min-w-40 items-center justify-center",
  "rounded-control border-2 border-secondary px-4 py-3",
  "bg-surface text-button text-ink shadow-control",
  "transition-colors duration-200 motion-reduce:transition-none",
  "hover:border-secondary-hover hover:bg-secondary-hover hover:text-on-primary",
].join(" ");

export function HeroSection() {
  return (
    <section
      id="hero"
     className="relative overflow-visible bg-surface"
    >
      {/* Decorative Lines */}
      <HeroLines />

      {/* Decorative Florals */}
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 inset-s-0 z-10 w-40 select-none opacity-90 sm:w-52 lg:w-64"
      />

      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 inset-e-0 z-10 w-40 -scale-x-100 select-none opacity-90 sm:w-52 lg:w-64"
      />

      {/* Hero Content */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-16 pt-20 lg:grid-cols-2 lg:pb-24 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <Sparkles
            size={36}
            aria-hidden="true"
            className="fill-secondary text-secondary"
          />

          <h1 className="text-4xl text-heading sm:text-5xl lg:text-hero">
            نصنع لحظات تُبقى في
            <br />
            الذاكرة .........
          </h1>

          <p className="max-w-md text-ink-secondary">
            من أول فكرة إلى آخر تفصيلة، نرتّب احتفالك بذوق واهتمام لتعيشي
            اللحظة بكل تفاصيلها.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/booking" className={primaryActionClass}>
              احجز الآن
            </Link>

            <a href="#occasions" className={secondaryActionClass}>
              اكتشف المزيد
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <img
            src={heroImage}
            alt="تنسيق بالونات وقوس مزخرف لحفلة عيد ميلاد"
            className="aspect-square w-full rounded-panel object-cover shadow-card"
          />
        </motion.div>
      </div>

      {/* Blossom Decoration */}
   {/* Blossom Decoration */}
{/* Blossom Decoration */}
{/* Blossom Decoration */}
{/* Blossom Decoration */}
{/* Blossom Decoration */}
<div className="pointer-events-none absolute inset-x-0 bottom-[-2vw] z-20 overflow-x-clip overflow-y-visible">
  <img
    src={blossomBranch}
    alt=""
    aria-hidden="true"
    className="
      block
      w-[65vw]
      max-w-[800px]
      h-auto
      select-none
      opacity-20
      mix-blend-multiply
      rotate-[-20.15deg]
      origin-bottom-left
      -scale-x-100
    "
  />
</div>
    </section>
  );
}
