export interface CatalogPageMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface CatalogPageQuery {
  page?: number;
  limit?: number;
}

export interface CatalogSearchQuery extends CatalogPageQuery {
  search?: string;
  /** GET /items only: "newest" | "mostRequested". GET /packages has no sort key. */
  sort?: "newest" | "mostRequested";
}

/** Filters the backend really supports (swagger GET /items and GET /packages). */
export interface CatalogServerQuery {
  search?: string;
  sort?: "newest" | "mostRequested";
}

export interface CatalogPage {
  success: true;
  data: unknown[];
  meta?: CatalogPageMeta;
}

/**
 * The swagger does not document response bodies for the catalog, so these
 * are lenient shapes. Every field the UI needs is read in
 * features/catalog/mappers.ts, which tolerates missing or renamed fields.
 */
export type ApiRecord = Record<string, unknown>;
