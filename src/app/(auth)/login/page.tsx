'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className='min-h-screen bg-neutral-100 flex items-center justify-center'>
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='w-full max-w-md'
      >
        <div className='bg-white rounded-2xl shadow-xl p-6 space-y-6 border border-neutral-200'>
          <div className='flex items-center gap-[9.19px]'>
            <Image
              // className='w-8 h-8 md:w-10.5 md:h-10.5'
              src='images/Logo.svg'
              alt='Logo'
              width={42}
              height={42}
            />
            <span className='text-2xl font-bold'>Shirt</span>
          </div>
          <div>
            <h1 className='text-2xl font-bold'>Login</h1>
            <p className='text-muted-foreground text-base'>
              Access your account and start shopping in seconds
            </p>
          </div>
          <form className='space-y-4'>
            <Input
              className='h-14'
              id='email'
              type='email'
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className='relative'>
              <Input
                className='h-14'
                id='password'
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 transform -translate-y-1/2  hover:text-gray-700'
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <Button
              type='submit'
              className='w-full text-base cursor-pointer h-12'
            >
              Login
            </Button>
            <div className='text-center text-base'>
              Don&apos;t have an account?{' '}
              <a href='/register' className='font-bold hover:underline'>
                Register
              </a>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
