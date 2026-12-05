
import { Link } from "react-router";
import { motion } from "motion/react";
import { Sparkle } from "lucide-react";

import heroImage from "@/assets/home/hero.jpg";
import floralCorner from "@/assets/home/decor-floral-corner.webp";
import blossomBranch from "@/assets/home/decor-blossom-branch.webp";

import "../styles/hero-fit.css";

import HeroLines from "./HeroLines";
import { HeroImage } from "./HeroImage";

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
     className="relative overflow-x-clip overflow-y-visible bg-page"
    >
      {/* Decorative Lines */}
      <HeroLines />

      {/* Decorative Florals */}
      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 lg:-top-8 inset-s-0 z-10 w-20 max-h-[5.5rem] object-contain object-top select-none opacity-90 sm:w-32 sm:max-h-32 lg:w-64 lg:max-h-none"
      />

      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 lg:-top-8 inset-e-0 z-10 w-20 max-h-[5.5rem] object-contain object-top -scale-x-100 select-none opacity-90 sm:w-32 sm:max-h-32 lg:w-64 lg:max-h-none"
      />

      {/* Hero Content */}
      <div dir="rtl"
        className="relative z-20 grid w-full items-center gap-8 pb-4 pt-28 sm:pt-36 lg:grid-cols-[minmax(0,54fr)_minmax(0,46fr)] lg:gap-0 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-0 space-y-6 px-6 sm:px-10 lg:ps-[clamp(2rem,8vw,8rem)] lg:pe-8 lg:pb-16"
        >
          <div className="flex items-center gap-3">
            <h1 className="min-w-0 text-3xl text-heading sm:text-4xl lg:text-[clamp(2rem,3vw,3rem)]">
              نصنع لحظات تُبقى في الذاكرة .........
            </h1>

            <Sparkle
              aria-hidden="true"
              strokeWidth={0.75}
              className="size-8 shrink-0 rotate-12 fill-secondary text-secondary sm:size-12 lg:size-16"
            />
          </div>

          <p className="max-w-md text-ink-secondary">
            من أول فكرة إلى آخر تفصيلة، نرتّب احتفالك بذوق واهتمام لتعيشي
            اللحظة بكل تفاصيلها.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/booking" className={primaryActionClass}>
              احجز الآن
            </Link>

            <a href="#event-types" className={secondaryActionClass}>
              اكتشف المزيد
            </a>
          </div>
        </motion.div>

        <HeroImage
          src={heroImage}
          alt="تنسيق بالونات وقوس مزخرف لحفلة عيد ميلاد"
        />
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
      max-w-[50rem]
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
