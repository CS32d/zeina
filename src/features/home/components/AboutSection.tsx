import { AnimatedStat } from "./AnimatedStat";
import imgFront from "@/assets/home/gallery-birthday-rainbow.jpg";
import imgTop from "@/assets/home/occasion-engagement.jpg";
import imgBottom from "@/assets/home/occasion-graduation.jpg";
import { DecorFlower } from "./DecorFlower";

const stats = [
  { value: "+450", label: "مناسبة منسقة" },
  { value: "100%", label: "تجهيز يدوي" },
  { value: "24 ساعة", label: "توصيل داخل المدينة" },
];

function AboutPhotos() {
  return (
    <div className="relative mx-auto aspect-[1.08] w-full max-w-[31rem]">
      <img
        src={imgTop}
        alt="ديكور مناسبة بألوان دافئة"
        loading="lazy"
        className="absolute left-[4%] top-[3%] h-[41%] w-[39%] rounded-[2rem] object-cover"
      />

      <img
        src={imgBottom}
        alt="ديكور حفل تخرج"
        loading="lazy"
        className="absolute bottom-[3%] left-[2%] h-[41%] w-[39%] rounded-[2rem] object-cover"
      />

      <div className="absolute right-[4%] top-[14%] h-[67%] w-[66%]">
        <div className="absolute -right-2 -top-2 size-full rounded-[2rem] bg-primary" />

        <img
          src={imgFront}
          alt="تنسيق ديكور بالونات وزهور"
          loading="lazy"
          className="relative size-full rounded-[2rem] object-cover"
        />
      </div>

      <DecorFlower className="absolute -right-2 -top-2 size-12 md:size-16" />
      <DecorFlower className="absolute bottom-0 left-[47%] size-12 md:size-16" />
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      dir="rtl"
      aria-labelledby="about-title"
      className="scroll-mt-28 bg-page py-12 md:py-16 lg:py-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 md:grid-cols-2 md:gap-12 lg:px-12">

        <AboutPhotos />

        <div className="flex min-w-0 flex-col items-start gap-5 text-start">

          <span className="rounded-pill bg-[#F1E4D5] px-5 py-2 text-sm text-ink-secondary">
            حكايتنا وشغفنا
          </span>

          <h2
            id="about-title"
            className="font-display text-3xl font-bold leading-snug text-primary lg:text-[2.5rem]"
          >
            عن إيفنت بوكس: شغف التفاصيل العربية
          </h2>

          <p className="text-base leading-loose text-ink-secondary">
            ولدت إيفنت بوكس من إيمان عميق بأن الضيافة العربية ليست مجرد مناسبة عابرة،
            بل لوحة فنية تُروى تفاصيلها عبر الألوان الدافئة، ورائحة العود والورد،
            ولمسة الفخامة الهادئة.
          </p>

          <p className="text-base leading-loose text-ink-secondary">
            نعمل مع حرفيين ومصممي زهور محليين لنبتكر صناديق متكاملة تجمع بين
            أصالة الهوية العربية وسهولة التجهيز العصري في منزلك.
          </p>

          <div className="grid w-full grid-cols-3 gap-2 border-t border-border pt-4 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center gap-1 rounded-xl border border-border bg-surface px-2 py-4 text-center shadow-sm"
              >
                <strong className="text-lg font-bold text-primary sm:text-xl">
                  <AnimatedStat value={stat.value} />
                </strong>

                <span className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
