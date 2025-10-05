'use client';

import { hitAPI } from '@/app/lib/axios';
import { ProductsResponse } from '@/app/types/products';

export async function getProducts(): Promise<ProductsResponse> {
  const { data } = await hitAPI.get<ProductsResponse>(
    '/api/products?sort=newest&order=desc&page=1&limit=16'
  );
  return data;
}
