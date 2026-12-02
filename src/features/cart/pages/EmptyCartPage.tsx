import balloon from "@/assets/cart/sad-balloon.webp";
import { PageBackdrop } from "@/components/common/PageBackdrop";

export default function EmptyCartPage() {
  return (
    <PageBackdrop>
      <section
        dir="rtl"
        aria-labelledby="empty-cart-title"
        className="mx-auto w-[calc(100%-2rem)] max-w-[690px] sm:w-[calc(100%-3rem)]"
      >
        <div className="flex min-h-[626px] flex-col items-center justify-center gap-6 rounded-[25px] border-[3px] border-border bg-surface px-6 py-10 text-center shadow-card">
          <img
            src={balloon}
            alt=""
            width={127}
            height={260}
            className="h-[260px] w-auto"
          />

          <h1
            id="empty-cart-title"
            className="font-display text-heading-1 text-[#E39598]"
          >
            لحظاتك الجميلة تنتظر أن تبدأ!
          </h1>
        </div>
      </section>
    </PageBackdrop>
  );
}
