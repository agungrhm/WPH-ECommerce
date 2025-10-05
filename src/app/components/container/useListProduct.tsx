'use client';

import { useProducts } from '@/app/features/posts/hooks';
import Image from 'next/image';

const ListProducts = () => {
  const { data, isLoading, isError, error } = useProducts();
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 lg:gap-5'>
      {data?.data.products?.map((product) => (
        <div
          key={product.id}
          className='rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer'
        >
          <a href='/product'>
            <Image
              src={product.images[0]}
              alt={product.title}
              width={285}
              height={285}
            />
            <div className='p-3 text-sm'>
              <h3>{product.title}</h3>
              <p className='font-bold'>Rp{product.price}</p>
              <div className='flex items-center gap-0.5'>
                <Image
                  src='images/star.svg'
                  alt='star'
                  width={20}
                  height={20}
                />
                <span>{product.rating}</span>
              </div>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
};
export default ListProducts;
