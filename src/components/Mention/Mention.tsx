/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Stack from '../Stack';
import Link from 'next/link';
import { medias } from '@/data/mentions';

export default function Mention() {
 return (
  <footer className='bg-primary lg:pt-[5rem] pt-[2rem]'>
   <Stack
    variant='container'
    flexWrap
    className='py-[1.5rem] border-t border-b border-subtle items-center justify-between'
   >
    <Stack className='items-center lg:gap-[15rem] gap-[2rem]'>
     {medias.map((e) => (
      <Link href={e.link} key={Math.random()}>
       <img src={e.logo.src} alt={e.logo.alt} height={200} width={200}/>
      </Link>
     ))}
    </Stack>
   </Stack>
  </footer>
 );
}
