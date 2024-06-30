/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { Header, Footer, Stack, SectionTitle, Input } from '@/components';
import LineLong from '@/assets/line-3-long.svg';
import { footerLinks } from '@/data/footer-links';
import map from '@/assets/map.png'
import { socials } from '@/data/socials';
import Link from 'next/link';

export default function Contact() {
	return (
  <main>
   <Header active={5} />
   <Stack variant='wrapper' className='justify-center'>
    <Stack variant='wrapper-sm' className='flex-col mt-[2rem]'>
     <div className='flex gap-[1rem] items-center max-[480px]:justify-center'>
      <img src={LineLong.src} alt='' className='max-[480px]:hidden' />
      <h5 className='text-sm lg:text-base gradient-text'>CONTACT US</h5>
     </div>
     <h3 className='max-w-[575px] max-[480px]:text-center min-[480px]w-[fit-content] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
      Let's work together
     </h3>
     <div className='mt-[3.5rem] flex flex-wrap gap-[3.5rem] items-center'>
      <form className='p-[1.5rem] md:p-[2.25rem] flex flex-col bg-grey flex-1 basis-[467px] rounded-[12px] gap-[1rem] md:gap-[2rem]'>
       <h3 className='text-[1.25rem] md:text-[1.5rem] lg:text-[2rem] font-semibold max-[480px]:text-center'>
        Send us a message
       </h3>

       <Input placeholder='Full name' className='text-sm md:text-base' />
       <div className='flex flex-wrap gap-[1rem] md:gap-[2rem] w-full'>
        <Input
         flexBasis='177px'
         flexGrow='1'
         placeholder='Email'
         className='text-sm md:text-base'
        />
        <Input
         flexBasis='177px'
         flexGrow='1'
         placeholder='Phone Number'
         className='text-sm md:text-base'
        />
       </div>
       <Input
        placeholder='Company Name (Optional)'
        className='text-sm md:text-base'
       />
       <Input
        placeholder='Website (Optional)'
        className='text-sm md:text-base'
       />
       <textarea
        placeholder='Message'
        style={{
         background: 'transparent',
         outline: 'none',
         boxShadow: 'none',
        }}
        cols={4}
        className={`border-b pt-[0.75rem] border-subtle w-full min-h-[5.5rem] text-base text-subtlest text-sm md:text-base`}
       ></textarea>

       <button className='bg-gradient h-[52px] px-[1.25rem] right-[0] rounded-[360px] text-xs md:text-sm font-medium mt-[1rem]'>
        SUBMIT
       </button>
      </form>
      <div className='flex-1 basis-[467px] flex flex-col gap-[1rem]'>
       <h3 className='text-[1.25rem] md:text-[1.5rem] lg:text-[2rem] font-semibold'>
        Contact information
       </h3>
       <div className='flex flex-col gap-[1.5rem]'>
        {footerLinks
         .filter((e, index) => index === 2)
         .map((e) =>
          e.sectLinks.map((e) => (
           <div key={Math.random()} className='flex flex-col gap-[0.25rem]'>
            <p className='text-sm text-subtlest'>{e.extdetails}</p>
            <p className='text-base md:text-lg text-subtle'>{e.name}</p>
           </div>
          ))
         )}
       </div>
       <Stack className='items-center gap-[1.25rem]'>
        {socials.map((e) => (
         <Link href={e.link} target="blank" key={Math.random()}>
          <img src={e.logo.src} alt='' />
         </Link>
        ))}
       </Stack>
      </div>
     </div>
    </Stack>
   </Stack>
   <img
    src={map.src}
    alt=''
    className='w-full object-cover'
    style={{
     aspectRatio: '1/0.4',
    }}
   />
   <Footer />
  </main>
 );
}
