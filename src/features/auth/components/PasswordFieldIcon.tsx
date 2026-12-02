/** Figma "**|" glyph shown at the start of password fields. */
export function PasswordFieldIcon() {
  return (
    <span className="flex items-center gap-1 font-bold leading-none text-primary" dir="ltr">
      <span className="pt-1 text-base">**</span>
      <span className="h-5 w-0.5 rounded-pill bg-primary" />
    </span>
  );
}
