import Image from 'next/image';
import ListProducts from './useListProduct';

export default function ListProduct() {
  return (
    <div className='flex justify-evenly mt-6 lg:mt-12'>
      <div className='w-10/12'>
        <section className='h-[223px] lg:h-auto'>
          <div className='relative w-full h-[183px] rounded-[12px] bg-[#F3D7A4]  lg:h-[340px] lg:rounded-[16px]'>
            {/* <!-- Image --> */}
            <div className='w-1/2 flex items-center justify-center'>
              <div className='absolute top-[17px] lg:top-[5px] lg:left-[48px] h-[185px] lg:h-[376px]'>
                <Image
                  src='images/image 4.svg'
                  alt='img-hero'
                  width={185}
                  height={185}
                />
              </div>
            </div>

            {/* <!-- Teks --> */}
            <div className='w-1/2 flex items-center'>
              <div className='absolute top-[47px] lg:top-[93px] left-[200px] lg:left-[514px] h-[112px] lg:h-[184px] flex flex-col gap-3 lg:gap-8 opacity-100'>
                <h1 className='h-[32px] text-base font-bold lg:text-5xl lg:font-bold'>
                  NEW COLLECTION
                </h1>
                <p className='h-[40px] lg:h-[36px] font-display font-semibold lg:font-semibold text-[10px] lg:text-[21px] leading-[20px] lg:leading-[36px] tracking-[0%] opacity-100'>
                  Stylish men&rsquo;s apparel for every occasion
                </p>
                <button className='w-[93px] lg:w-[180px] h-[28px] lg:h-[48px] flex items-center justify-center gap-[6px] rounded-[6px] lg:rounded-[8px] px-2 py-2 bg-[#0A0D12] text-white text-sm font-medium'>
                  Get Now
                </button>
              </div>
            </div>
          </div>
        </section>
        {/* <!-- HERO SEACTION End --> */}

        {/* <!-- SEACTION PRODUCT Start --> */}
        <section className='w-full gap-4  lg:gap-10 pt-[64px] lg:pt-0'>
          {/* <!-- Featured Product Title --> */}
          <div className='h-[52px] py-2 px-4 lg:px-6'>
            <h1 className='h-[32px] text-3xl lg:text-4xl font-bold lg:h-[44px]'>
              Featured Product
            </h1>
          </div>

          {/* <!-- Product Grid --> */}

          <div className='w-full h-[2,388px]'>
            <ListProducts />
            {/* <div className='grid grid-cols-2 lg:grid-cols-4 lg:gap-5'>
              <ListProducts />

              <div className='product2'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card2.svg'
                  alt='Card2'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product3'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card3.svg'
                  alt='Card3'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product4'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card4.svg'
                  alt='Card4'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product5'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card5.svg'
                  alt='Card5'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product6'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card6.svg'
                  alt='Card6'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product7'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card7.svg'
                  alt='Card7'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product8'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card8.svg'
                  alt='Card8'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product9'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card9.svg'
                  alt='Card9'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product10'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card10.svg'
                  alt='Card10'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product11'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card11.svg'
                  alt='Card11'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product12'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card12.svg'
                  alt='Card12'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product13'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card13.svg'
                  alt='Card13'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product14'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card14.svg'
                  alt='Card14'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product15'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card15.svg'
                  alt='Card15'
                  width={210}
                  height={210}
                />
              </div>
              <div className='product16'>
                <Image
                  className='w-[210px] h-auto rounded-md lg:w-auto lg:h-auto lg:rounded-[12px]'
                  src='images/product-card16.svg'
                  alt='Card16'
                  width={210}
                  height={210}
                />
              </div>
            </div> */}

            {/* <!-- Button --> */}
            <div className='w-full h-[96px] pt-2 pb-10 pr-16 lg:pl-16 flex justify-center gap-6 items-center lg:h-auto'>
              <button className='w-[160px] h-[48px] border border-neutral-300 rounded-[12px] p-2 bg-white text-neutral-950 font-medium lg:w-[220px] lg:h-[48px] mx-auto'>
                Load More
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
