import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

export function BookingFlorals() {
  return (
    <>
      <img
        src={blossom}
        alt=""
        aria-hidden="true"
        className="booking-flower booking-flower-left"
      />

      <img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        className="booking-flower booking-flower-right"
      />
    </>
  );
}
