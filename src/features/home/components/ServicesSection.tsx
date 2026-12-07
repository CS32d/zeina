import { Award, Crown, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { DecorFlower } from "./DecorFlower";

/** STATIC (no API): Figma "خدماتنا". RTL order: first card on the right. */
const services: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "الباقات الملكية الجاهزة",
    text: "باقات متكاملة بتنسيقات مدروسة تناسب مختلف المناسبات والأذواق والميزانيات.",
    icon: Crown,
  },
  {
    title: "تأجير قطع الديكور",
    text: "اختر من مجموعتنا المتنوعة من قطع الديكور والإكسسوارات، وأضف لمستك الخاصة إلى مناسبتك.",
    icon: Award,
  },
  {
    title: "فريق تركيب وتجهيز",
    text: "يتولى فريقنا تركيب الديكورات وتجهيزها في موقع المناسبة، لتستمتع بوقتك دون عناء.",
    icon: Truck,
  },
];

function ServiceCard({
  title,
  text,
  icon: Icon,
}: {
  title: string;
  text: string;
  icon: LucideIcon;
}) {
  return (
    <article className="flex flex-col items-center gap-1 rounded-[1.9375rem] border-[0.1875rem] border-[#B99A68] bg-white px-5 pt-4 pb-5 text-center shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
      <span className="grid size-13.25 place-items-center rounded-full bg-white text-[#3A2215] shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
        <Icon aria-hidden="true" size={28} fill="currentColor" strokeWidth={1.5} />
      </span>
      <h3 className="font-sans text-xl leading-7 font-bold text-[#29180F]">{title}</h3>
      <p className="max-w-80 text-base leading-6 text-black">{text}</p>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative scroll-mt-24 overflow-hidden bg-[#F1EAEC] py-16 lg:py-section lg:min-h-[calc(100dvh-var(--site-header-height,6rem))] lg:flex lg:flex-col lg:justify-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 md:block"
        style={{
          background:
            "radial-gradient(ellipse at 100% 0%, #CBAAB5 0%, rgba(203,170,181,0) 70%)",
        }}
      />
      <div dir="rtl" className="relative mx-auto w-full max-w-360 px-6 md:px-16">
        <header className="mb-10 flex items-center justify-center gap-6 md:gap-8">
          <DecorFlower className="hidden size-14 md:block" />
          <div className="flex max-w-181 flex-col items-center gap-4 text-center">
            <h2
              id="services-title"
              className="font-display text-[2.5rem] leading-tight font-bold text-[#29180F] md:text-5xl lg:text-heading-1 lg:leading-tight"
            >
              خدماتنا
            </h2>
            <p className="text-sm text-black">
              نقدم لك مجموعة متكاملة من خدمات تأجير وتصميم وتجهيز الديكورات، لتجعل
              مناسبتك تجربة مميزة تعكس ذوقك وتناسب احتياجاتك.
            </p>
          </div>
          <DecorFlower className="hidden size-14 md:block" />
        </header>

        <div className="mx-auto grid max-w-307.5 gap-6 md:grid-cols-3 md:gap-12">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
