import { useSearchParams } from "react-router";
import { themePackages } from "@/mocks/themes";
import { PackageCatalog } from "../components/PackageCatalog";

export default function ThemesPage() {
  const [searchParams] = useSearchParams();
  const eventTypeParam = Number(searchParams.get("eventType"));

  const initialEventTypeId =
    Number.isNaN(eventTypeParam) || eventTypeParam === 0
      ? null
      : eventTypeParam;

  return (
    <PackageCatalog
      key={initialEventTypeId ?? "all"}
      packages={themePackages}
      initialEventTypeId={initialEventTypeId}
    />
  );
}
