/**
 * NOT WIRED: Figma "اللون". Items have no color field in the API, so this is a
 * static neutral dot. To wire later: pass `color` from the item and render it.
 */
export function ProductColorDot({ color }: { color?: string }) {
  return (
    <span className="cart-color">
      اللون :
      <i
        aria-hidden="true"
        style={{ background: color ?? "var(--color-secondary)" }}
      />
    </span>
  );
}
