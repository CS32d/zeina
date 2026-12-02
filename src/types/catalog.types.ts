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
}

export interface CatalogPage {
  success: true;
  data: unknown[];
  meta: CatalogPageMeta;
}
