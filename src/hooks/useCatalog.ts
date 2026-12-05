import { keepPreviousData, useQuery } from "@tanstack/react-query";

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
import type { CatalogServerQuery } from "@/types/catalog.types";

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

/** Empty search is not sent. Same filters give the same cache key. */
function serverParams(query?: CatalogServerQuery): CatalogServerQuery {
  const search = query?.search?.trim();

  return {
    ...(search ? { search } : {}),
    ...(query?.sort ? { sort: query.sort } : {}),
  };
}

export function usePackages(query?: CatalogServerQuery) {
  const enabled = useCatalogEnabled();
  const params = serverParams(query);

  return useQuery({
    queryKey: ["catalog", "packages", params],
    placeholderData: keepPreviousData,
    queryFn: async ({ signal }) => {
      const list = await catalogService.getAllPackages(signal, params);

      return {
        cards: list.map(toPackage),
        // Booking flow only offers active ids: the API rejects inactive ones.
        entries: list
          .filter((record) => record.isActive !== false)
          .map(toPackageEntry),
      };
    },
    enabled,
  });
}

export function useItems(query?: CatalogServerQuery) {
  const enabled = useCatalogEnabled();
  const params = serverParams(query);

  return useQuery({
    queryKey: ["catalog", "items", params],
    placeholderData: keepPreviousData,
    queryFn: async ({ signal }) => {
      const list = await catalogService.getAllItems(signal, params);

      return {
        cards: list.map(toProduct),
        entries: list
          .filter((record) => record.isActive !== false)
          .map(toProductEntry),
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
