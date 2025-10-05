'use client';

import { useQuery } from '@tanstack/react-query';
import { getProducts } from './api';
import { ProductsResponse } from '@/app/types/products';

export const useProducts = () => {
  return useQuery<ProductsResponse, Error>({
    queryKey: ['listproducts'],
    queryFn: getProducts,
    staleTime: 60 * 1000,
  });
};
