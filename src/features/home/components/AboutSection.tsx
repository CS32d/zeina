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
      className="pointer-events-none absolute -top-40 right-8 hidden h-75.75 w-59.75 text-[#D9AAB5] md:block"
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
      className="scroll-mt-24 py-10 lg:py-section"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div
          dir="rtl"
          className="relative mx-auto flex max-w-322 flex-col items-center overflow-hidden rounded-[20px] bg-[linear-gradient(to_left,#F2E6DE,#EBCFD5)] px-6 py-14 md:min-h-185 md:justify-center md:px-20 lg:px-30"
        >
          <CornerStar />
          <DecorFlower className="absolute left-[9%] top-2 hidden size-14 md:block" />
          <DecorFlower className="absolute inset-x-0 bottom-12 mx-auto hidden size-14 md:block" />

          <div className="relative flex w-full flex-col items-center gap-10 md:flex-row md:justify-center md:gap-20">
            <div className="flex w-full max-w-129 flex-col items-center gap-4 text-center md:gap-6">
              <h2
                id="about-title"
                className="font-display text-[56px] leading-tight font-bold text-ink md:text-[96px]"
              >
                من نحن
              </h2>
              <p className="text-lg leading-snug font-bold text-ink md:text-[25px]">
                منصة متخصصة بتأجير وتنسيق وتجهيز ديكورات المناسبات ، مع إمكانية
                تقديم تصاميم متخصصة حسب رغبة العميل
              </p>
            </div>

            <div className="flex w-full justify-center md:w-auto md:shrink-0">
              <div className="w-full max-w-75 md:w-113.5 md:max-w-none">
                <AboutPhotos />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
