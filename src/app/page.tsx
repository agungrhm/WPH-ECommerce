// import Image from 'next/image';
// import { StrictMode } from 'react';
import Header from './components/container/Header';
import ListProduct from './components/container/ListProduct';
import Footer from './components/container/Footer';
// import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
// import { main } from 'framer-motion/client';

// const queryClient = new QueryClient();

export default function Home() {
  return (
    <main>
      {/* // <StrictMode>
    //   <QueryClientProvider client={queryClient}> */}
      <Header />
      <ListProduct />
      <Footer />
      {/* </QueryClientProvider>
    </StrictMode> */}
    </main>
  );
}
