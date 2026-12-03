import { api } from "./api";

import type { ApiResponse } from "@/types/api.types";
import type {
  CatalogPage,
  CatalogPageQuery,
  CatalogSearchQuery,
} from "@/types/catalog.types";

async function getList(
  path: string,
  params: CatalogSearchQuery,
  signal?: AbortSignal,
) {
  const { data } = await api.get<CatalogPage>(path, {
    params,
    signal,
  });

  if (!data.success || !Array.isArray(data.data)) {
    throw new Error("Invalid catalog response");
  }

  return data;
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

  async getItem(id: number, signal?: AbortSignal) {
    const { data } = await api.get<ApiResponse<unknown>>(
      `/items/${id}`,
      { signal },
    );

    return data.data;
  },

  async getPackage(id: number, signal?: AbortSignal) {
    const { data } = await api.get<ApiResponse<unknown>>(
      `/packages/${id}`,
      { signal },
    );

    return data.data;
  },
};
