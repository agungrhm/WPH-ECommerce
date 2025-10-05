'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();
  return (
    <nav className='flex items-center justify-evenly h-16 md:h-21 shadow-md w-full'>
      <div className='w-10/12 flex items-center justify-between'>
        {/* Logo */}
        <div className='flex items-center gap-[9.19px] max-w-40'>
          <Image
            className='w-8 h-8 md:w-10.5 md:h-10.5'
            src='images/Logo.svg'
            alt='Logo'
            width={42}
            height={42}
          />
          <span className='hidden md:inline text-2xl font-bold'>Shirt</span>
        </div>
        {/* Catalog */}
        <div className='flex items-center gap-4 flex-1 max-w-2xl mx-6'>
          <a
            href='/catalog'
            className='flex items-center px-4 py-2.5 border border-b300 rounded-xl hover:bg-gray-50'
          >
            <Image
              className='w-5 h-5'
              src='images/grid.svg'
              alt='Catalog'
              width={20}
              height={20}
            />
            <span className='hidden md:inline ml-1.5 text-sm'>Catalog</span>
          </a>

          <div className='relative flex-1'>
            <span className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500'>
              <Image
                className='w-5 h-5'
                src='images/search.svg'
                alt='search icon'
                width={20}
                height={20}
              />
            </span>
            <input
              type='search'
              placeholder='Search'
              className='w-full pl-10 pr-4 py-2 border border-b300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
          </div>
        </div>

        {/* <!-- Cart + Profile --> */}
        <div className='flex items-center gap-4'>
          <a href='#' className='relative'>
            <Image
              className='w-6 h-6'
              src='images/shopping-cart-01.svg'
              alt='Cart'
              width={24}
              height={24}
            />
            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5'>
              3
            </span>
          </a>

          {/* <button className='sm:flex hidden  items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50'>
            <Image
              className='w-5 h-5 mr-2'
              src='images/user.svg'
              alt='Profile Image'
              width={32}
              height={32}
            />
            John Doe
          </button> */}

          <button
            onClick={() => router.push('/login')}
            className='px-6 py-2  border border-b300 rounded-md cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
          >
            Login
          </button>
          <button
            onClick={() => router.push('/register')}
            className='px-5 py-2 bg-foreground text-white rounded-md  cursor-pointer hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
          >
            Register
          </button>

          {/* Hamburger menu */}
          <div className='sm:hidden flex items-center'>
            <button
              id='nav-toggle'
              className='inline-flex items-center justify-center rounded-lg p-0 hover:bg-gray-100'
              aria-controls='mobile-menu'
              aria-expanded='false'
            >
              <Image
                className='h-6 w-6'
                src='images/Menu.svg'
                alt='Menu'
                width={24}
                height={24}
              />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
