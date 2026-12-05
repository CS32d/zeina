import partyPopper from "@/assets/booking-confirmation/party-popper.webp";

export interface BookingConfirmedCardProps {
  title?: string;
  message?: string;
  className?: string;
  /** Optional action under the message (e.g. "عرض تفاصيل الحجز"). */
  action?: React.ReactNode;
}

/** Booking success card (Figma "تأكيد عملية الحجز"). */
export function BookingConfirmedCard({
  title = "تم تأكيد عملية حجز الباقة",
  message = "مناسبتك أصبحت أقرب!",
  className = "",
  action,
}: BookingConfirmedCardProps) {
  return (
    <div
      role="status"
      className={[
        "flex w-full max-w-[35.5rem] flex-col items-center gap-4",
        "rounded-panel border-[0.1875rem] border-border bg-surface",
        "px-6 py-10 text-center shadow-card",
        className,
      ].join(" ")}
    >
      <img
        src={partyPopper}
        alt=""
        width={92}
        height={100}
        className="h-[6.25rem] w-auto"
      />

      <div className="flex flex-col items-center gap-1">
        <p className="font-display text-heading-3 text-calendar-available">
          {title}
        </p>

        <h2 className="font-display text-heading-2 text-ink">{message}</h2>
      </div>

      {action}
    </div>
  );
}
