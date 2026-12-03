import { useQuery } from "@tanstack/react-query";

import {
  toEventType,
  toPackage,
  toPackageEntry,
  toPackageDetails,
  toProduct,
  toProductDetails,
  toProductEntry,
} from "@/features/catalog/mappers";
import { catalogService } from "@/services/catalog.service";
import { useAuthStore } from "@/stores/auth.store";

/**
 * The catalog endpoints require a bearer token (the swagger marks every
 * route as protected), so queries wait for a signed-in customer.
 */
function useCatalogEnabled() {
  return useAuthStore((state) => Boolean(state.accessToken));
}

export function useEventTypes() {
  const enabled = useCatalogEnabled();

  return useQuery({
    queryKey: ["catalog", "event-types"],
    queryFn: async ({ signal }) =>
      (await catalogService.getAllEventTypes(signal))
        .filter((record) => record.isActive !== false)
        .map(toEventType),
    enabled,
  });
}

export function usePackages() {
  const enabled = useCatalogEnabled();

  return useQuery({
    queryKey: ["catalog", "packages"],
    queryFn: async ({ signal }) => {
      const list = await catalogService.getAllPackages(signal);

      return {
        cards: list.map(toPackage),
        entries: list.map(toPackageEntry),
      };
    },
    enabled,
  });
}

export function useItems() {
  const enabled = useCatalogEnabled();

  return useQuery({
    queryKey: ["catalog", "items"],
    queryFn: async ({ signal }) => {
      const list = await catalogService.getAllItems(signal);

      return {
        cards: list.map(toProduct),
        entries: list.map(toProductEntry),
      };
    },
    enabled,
  });
}

export function usePackageDetails(id: number) {
  const enabled = useCatalogEnabled();

  return useQuery({
    queryKey: ["catalog", "package", id],
    queryFn: async ({ signal }) =>
      toPackageDetails(await catalogService.getPackage(id, signal)),
    enabled: enabled && Number.isFinite(id),
    retry: false,
  });
}

export function useProductDetails(id: number) {
  const enabled = useCatalogEnabled();

  return useQuery({
    queryKey: ["catalog", "item", id],
    queryFn: async ({ signal }) =>
      toProductDetails(await catalogService.getItem(id, signal)),
    enabled: enabled && Number.isFinite(id),
    retry: false,
  });
}
