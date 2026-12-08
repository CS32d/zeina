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
  const signedIn = useCatalogEnabled();
  const scope = signedIn ? "authenticated" : "public";
  const params = serverParams(query);

  return useQuery<{
    cards: ReturnType<typeof toPackage>[];
    entries: ReturnType<typeof toPackageEntry>[];
  }>({
    queryKey: ["catalog", "packages", params, scope],
    placeholderData: (previousData, previousQuery) =>
      previousQuery?.queryKey[3] === scope ? previousData : undefined,
    queryFn: async ({ signal }) => {
      const list = await catalogService.getAllPackages(signal, params, !signedIn);

      return {
        cards: list.map(toPackage),
        // Booking flow only offers active ids: the API rejects inactive ones.
        entries: list
          .filter((record) => record.isActive !== false)
          .map(toPackageEntry),
      };
    },
  });
}

export function useItems(query?: CatalogServerQuery) {
  const signedIn = useCatalogEnabled();
  const scope = signedIn ? "authenticated" : "public";
  const params = serverParams(query);

  return useQuery<{
    cards: ReturnType<typeof toProduct>[];
    entries: ReturnType<typeof toProductEntry>[];
  }>({
    queryKey: ["catalog", "items", params, scope],
    placeholderData: (previousData, previousQuery) =>
      previousQuery?.queryKey[3] === scope ? previousData : undefined,
    queryFn: async ({ signal }) => {
      const list = await catalogService.getAllItems(signal, params, !signedIn);

      return {
        cards: list.map(toProduct),
        entries: list
          .filter((record) => record.isActive !== false)
          .map(toProductEntry),
      };
    },
  });
}

export function usePackageDetails(id: number) {
  const signedIn = useCatalogEnabled();
  const scope = signedIn ? "authenticated" : "public";

  return useQuery({
    queryKey: ["catalog", "package", id, scope],
    queryFn: async ({ signal }) =>
      toPackageDetails(await catalogService.getPackage(id, signal, !signedIn)),
    enabled: Number.isFinite(id),
    retry: false,
  });
}

export function useProductDetails(id: number) {
  const signedIn = useCatalogEnabled();
  const scope = signedIn ? "authenticated" : "public";

  return useQuery({
    queryKey: ["catalog", "item", id, scope],
    queryFn: async ({ signal }) =>
      toProductDetails(await catalogService.getItem(id, signal, !signedIn)),
    enabled: Number.isFinite(id),
    retry: false,
  });
}
