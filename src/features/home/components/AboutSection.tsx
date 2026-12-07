import imgFront from "@/assets/home/gallery-birthday-rainbow.jpg";
import imgTop from "@/assets/home/occasion-engagement.jpg";
import imgBottom from "@/assets/home/occasion-graduation.jpg";

import { DecorFlower } from "./DecorFlower";

/** Figma 454x514 photo cluster, positions in % so it scales down on mobile. */
function AboutPhotos() {
  const photo = "absolute object-cover rounded-[9.25%]";
  return (
    <div className="relative aspect-454/514 w-full max-w-113.5">
      <img
        src={imgTop}
        alt=""
        loading="lazy"
        className={`${photo} left-[48.5%] top-0 h-[39.9%] w-[45.2%]`}
      />
      <img
        src={imgBottom}
        alt=""
        loading="lazy"
        className={`${photo} right-0 top-[60.1%] h-[39.9%] w-[45.2%]`}
      />
      <div className="absolute left-0 top-[22.8%] h-[67.5%] w-[77.1%]">
        <span className="absolute right-0 top-0 size-[96.3%] rounded-[12%] bg-primary" />
        <img
          src={imgFront}
          alt=""
          loading="lazy"
          className="absolute left-0 bottom-0 size-[96.3%] rounded-[12%] object-cover"
        />
      </div>
    </div>
  );
}

/** Four-point curved sparkle that bleeds off the top corner of the card. */
function CornerStar() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 239 303"
      className="pointer-events-none absolute -top-40 right-8 hidden h-75.75 w-59.75 lg:top-[-2.8rem] lg:right-[0.9rem] text-[#D9AAB5] md:block"
    >
      <path
        d="M120 0 Q122 148 239 152 Q122 156 120 303 Q118 156 0 152 Q118 148 120 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Figma "من نحن". STATIC on purpose (no API): text and photos are fixed.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 py-10 lg:pb-section lg:pt-8 lg:min-h-[calc(100dvh-var(--site-header-height,6rem))] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:max-w-[84rem]">
        <div
          dir="rtl"
          className="relative mx-auto flex max-w-322 lg:max-w-[64rem] flex-col items-center overflow-hidden rounded-[1.25rem] bg-[linear-gradient(to_left,#F2E6DE,#EBCFD5)] px-6 py-14 lg:aspect-[1288/741] md:px-20 lg:justify-center lg:px-30"
        >
          <CornerStar />
          <DecorFlower className="absolute left-[9%] top-2 hidden size-14 md:block lg:left-[7.15%] lg:top-[7.25rem] lg:size-[3.625rem]" />
          <DecorFlower className="absolute inset-x-0 bottom-4 mx-auto hidden size-14 md:block lg:inset-x-auto lg:bottom-[2.3rem] lg:left-[49.9%] lg:mx-0 lg:size-[3.625rem]" />
          {/* Figma top-centre flower (decorative, lg only). */}
          <DecorFlower className="absolute left-[43.2%] top-[3.3rem] hidden size-[3.625rem] lg:block" />

          <div className="relative flex w-full flex-col items-center gap-10 lg:flex-row lg:justify-center lg:gap-20">
            <div className="flex w-full max-w-129 flex-col items-center gap-4 text-center lg:gap-6">
              <h2
                id="about-title"
                className="font-display text-[3.5rem] leading-tight font-bold text-ink md:text-[4.5rem] lg:text-[6rem]"
              >
                من نحن
              </h2>
              <p className="text-lg leading-snug font-bold text-ink md:text-[1.5625rem]">
                منصة متخصصة بتأجير وتنسيق وتجهيز ديكورات المناسبات ، مع إمكانية
                تقديم تصاميم متخصصة حسب رغبة العميل
              </p>
            </div>

            <div className="flex w-full justify-center lg:w-auto lg:shrink-0">
              <div className="w-full max-w-75 lg:w-[22rem] lg:max-w-none">
                <AboutPhotos />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
