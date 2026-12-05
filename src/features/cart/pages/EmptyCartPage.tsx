import balloon from "@/assets/cart/sad-balloon.webp";
import { PageBackdrop } from "@/components/common/PageBackdrop";

export default function EmptyCartPage() {
  return (
    <PageBackdrop>
      <section
        dir="rtl"
        aria-labelledby="empty-cart-title"
        className="mx-auto w-[calc(100%-2rem)] max-w-[43.125rem] sm:w-[calc(100%-3rem)]"
      >
        <div className="flex min-h-[39.125rem] flex-col items-center justify-center gap-6 rounded-[1.5625rem] border-[0.1875rem] border-border bg-surface px-6 py-10 text-center shadow-card">
          <img
            src={balloon}
            alt=""
            width={127}
            height={260}
            className="h-[16.25rem] w-auto"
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
