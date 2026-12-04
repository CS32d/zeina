import { Navigate, useSearchParams } from "react-router";

/** Keeps old /themes?eventType=ID links working: now /packages?eventTypeId=ID. */
export function LegacyThemesRedirect() {
  const [params] = useSearchParams();
  const id = params.get("eventType");

  return (
    <Navigate
      to={id ? `/packages?eventTypeId=${encodeURIComponent(id)}` : "/packages"}
      replace
    />
  );
}
