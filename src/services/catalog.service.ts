import { api, publicApi } from "./api";

import type { ApiResponse } from "@/types/api.types";
import type {
  ApiRecord,
  CatalogPage,
  CatalogPageQuery,
  CatalogSearchQuery,
} from "@/types/catalog.types";

const PAGE_SIZE = 20;
const MAX_PAGES = 10;

async function getList(
  path: string,
  params: CatalogSearchQuery,
  signal?: AbortSignal,
) {
  const { data } = await (path.startsWith("/public/") ? publicApi : api).get<CatalogPage>(path, {
    params,
    signal,
  });

  if (!data.success || !Array.isArray(data.data)) {
    throw new Error("Invalid catalog response");
  }

  return data;
}

/** Reads every page of a paginated list (the UI filters client side). */
async function getAll(
  path: string,
  params: CatalogSearchQuery,
  signal?: AbortSignal,
): Promise<ApiRecord[]> {
  const all: ApiRecord[] = [];

  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const result = await getList(
      path,
      { ...params, page, limit: PAGE_SIZE },
      signal,
    );

    all.push(...(result.data as ApiRecord[]));

    if (!result.meta?.hasNextPage) break;
  }

  return all;
}

export const catalogService = {
  getEventTypes(
    params: CatalogPageQuery = {},
    signal?: AbortSignal,
  ) {
    return getList("/event-types", params, signal);
  },

  getItems(
    params: CatalogSearchQuery = {},
    signal?: AbortSignal,
  ) {
    return getList("/items", params, signal);
  },

  getPackages(
    params: CatalogSearchQuery = {},
    signal?: AbortSignal,
  ) {
    return getList("/packages", params, signal);
  },

  getAllEventTypes(signal?: AbortSignal) {
    return getAll("/event-types", {}, signal);
  },

  getAllItems(signal?: AbortSignal, params: CatalogSearchQuery = {}, isPublic = false) {
    return getAll(isPublic ? "/public/items" : "/items", params, signal);
  },

  /** Packages support `search` only (no sort key, no price, no event type). */
  getAllPackages(signal?: AbortSignal, params: CatalogSearchQuery = {}, isPublic = false) {
    return getAll(isPublic ? "/public/packages" : "/packages", { search: params.search }, signal);
  },

  async getItem(id: number, signal?: AbortSignal, isPublic = false) {
    const { data } = await (isPublic ? publicApi : api).get<ApiResponse<ApiRecord>>(
      `${isPublic ? "/public" : ""}/items/${id}`,
      { signal },
    );

    return data.data;
  },

  async getPackage(id: number, signal?: AbortSignal, isPublic = false) {
    const { data } = await (isPublic ? publicApi : api).get<ApiResponse<ApiRecord>>(
      `${isPublic ? "/public" : ""}/packages/${id}`,
      { signal },
    );

    return data.data;
  },
};
