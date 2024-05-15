import React from 'react';
import { useRouter } from 'next/router';
import { Header, Footer, Stack, SectionTitle, AnimatedButton } from '@/components';
import { services } from '@/data/services';
export default function Services() {
  const router = useRouter();
	return (
  <main>
   <Header active={3} />
   <Stack variant='wrapper' className='flex-wrap gap-[3.5rem] mt-[3rem]'>
    <Stack direction='column' className='basis-[362px] flex-grow'>
     <SectionTitle title='OUR SERVICES' />
     <h3 className='text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
      Technology that meets your needs
     </h3>

     <AnimatedButton
      className='text-base font-medium mt-[5rem] px-[2.5rem] w-[fit-content]'
      style={{ fontSize: '1.3rem' }}
      onClick={() => router.push('/contact')}
     >
      TALK TO US
     </AnimatedButton>
    </Stack>
    <Stack className='flex-1 basis-[782px] gap-[4.5rem]' direction='column'>
     {services.map((e, index) => (
      <div
       key={Math.random()}
       className='flex flex-col gap-[1.25rem]'
       id={e.id}
      >
       <div className='flex flex-col gap-[1rem]'>
        <h3 className='text-[3rem] lg:text-[3.5rem] font-extrabold stroke-text leading-[normal]'>
         0{index + 1}
        </h3>
        <div
         style={{
          background: 'linear-gradient(to right, #1872EB, #09BFE7, #12141D00)',
          height: 1,
         }}
        ></div>
       </div>
       <div className='flex flex-col gap-[0.5rem]'>
        <h3 className='text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] font-extrabold'>
         {e.title}
        </h3>
        <p
         className='text-grey text-base leading-[156%]'
         style={{ fontSize: '1.4rem' }}
        >
         {e.details}
        </p>
       </div>
      </div>
     ))}
     <AnimatedButton
      className='text-base font-medium mt-[5rem] px-[2.5rem] w-[fit-content]'
      style={{ fontSize: '1.3rem' }}
      onClick={() => router.push('/contact')}
     >
      TALK TO US
     </AnimatedButton>
    </Stack>
   </Stack>
   <Footer />
  </main>
 );
}
