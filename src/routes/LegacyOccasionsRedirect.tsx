import { Navigate, useParams } from "react-router";

/** Keeps old /occasions and /occasions/:id links working: now /event-types. */
export function LegacyOccasionsRedirect() {
  const { id } = useParams();

  return <Navigate to={id ? `/event-types/${id}` : "/event-types"} replace />;
}
