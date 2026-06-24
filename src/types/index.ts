export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedProducts {
  data: Product[];
  nextCursor: string | null;
  hasMore: boolean;
}
