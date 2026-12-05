export function AuthHeading({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      {title && (
        <h1 className="font-display text-heading-1 text-[#101828]">
          {title}
        </h1>
      )}

      {subtitle && (
        <p className="text-body text-ink">
          {subtitle}
        </p>
      )}
    </div>
  );
}
