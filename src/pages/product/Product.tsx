/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import {
	AnimatedButton,
	Stack,
	SectionTitle,
	Header,
	Footer,
} from '@/components';
import indicatorLeft from '@/assets/indicator-left.svg';
import indicatorRight from '@/assets/indicator-right.svg';

import cashInApp from '@/assets/cash-in-app.png';
export default function Product() {
	return (
  <div className='bg-primary'>
   <Header active={4} />
   <Stack variant='wrapper' direction='column' className='bg-grid-white/[0.9]'>
    <div className='flex flex-col items-center pt-[3rem] gap-[0.5rem]'>
     <div className='flex items-center gap-[1rem]'>
      <img src={indicatorLeft.src} className='max-[440px]:hidden' alt='' />
      <p className='text-sm lg:text-base gradient-text'>FLAGSHIP PRODUCT</p>
      <img src={indicatorRight.src} className='max-[440px]:hidden' alt='' />
     </div>
     <h3 className='max-w-[575px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[100%] font-extrabold'>
      Cash-in App
     </h3>
    </div>
    <div className='flex-1 rounded-[12px] md:py-[3.5rem] lg:py-[5rem] flex items-center flex-wrap gap-[2rem] md:gap-[3rem] lg:gap-[5rem] justify-center'>
     <div className='flex-[4] flex justify-center md:max-w-[450px] basis-[250px]'>
      <img src={cashInApp.src} className='max-[840px]:max-w-[250px]' alt='' />
     </div>
     <div className='flex-[5] md:max-w-[500px] gap-[1.5rem] md:gap-[2rem] flex flex-col basis-[310px]'>
      <p
       className='text-base leading-[156%] text-subtle'
       style={{ fontSize: '1.4rem' }}
      >
       Our flagship product, Cash-in App, stands as Nigeria’s first automated
       Crypto-to-Naira App. This innovative solution automatically converts
       users' cryptocurrency assets into Naira and instantly transfers the
       latter to the users’ nominated local bank accounts, offering unparalleled
       simplicity, efficiency and security in crypto liquidations.
       <br /> <br />
       With Cash-in App, users can navigate the complexities of cryptocurrency
       transactions with confidence, making it easier than ever to participate
       in the digital ecosystem.
      </p>

      <AnimatedButton
       className='text-base font-medium px-[1.5rem] w-[fit-content]'
       style={{ fontSize: '1.3rem' }}
       onClick={() => window.open('https://cash-in.app', '_blank')}
      >
       CASH-IN WEBSITE
      </AnimatedButton>
     </div>
    </div>
   </Stack>
   <Footer />
  </div>
 );
}
