export interface Item {
  id: string;
  title: string;
  city: string;
  price: number;
  surface?: number;
  // optional URL to a thumbnail image
  image?: string;
}

export interface ItemListResponse {
  items: Item[];
  total: number;
  page: number;
  limit: number;
}

export type ItemListQuery = Partial<{
  city: string;
  minPrice: number;
  maxPrice: number;
  minSurface: number;
  maxSurface: number;
  page: number;
  limit: number;
}>;
