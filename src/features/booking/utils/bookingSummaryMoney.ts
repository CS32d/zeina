export function money(value: number | null | undefined, fallback = "—") {
  return value === null || value === undefined
    ? fallback
    : `$${value.toFixed(2)}`;
}
