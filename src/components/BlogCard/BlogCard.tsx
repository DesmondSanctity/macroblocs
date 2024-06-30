/* eslint-disable @next/next/no-img-element */
import React from 'react';
import blog2 from '@/assets/blog-2.jpg';
import divider from '@/assets/divider.svg';
import Link from 'next/link';

export default function BlogCard({
 post,
}: {
 post: {
  id: string;
  imageLink: string;
  title: string;
  link: string;
  author: string;
  datePublished: string;
 };
}) {
 return (
  <div className='basis-[250px] md:basis-[30vw] lg:basis-[25vw] grow md:max-w-[350px] max-w-[400px] lg:max-w-[400px] flex flex-col gap-[1rem] lg:gap-[1.25rem] blog-card'>
   <Link
    href={`${post?.link}`}
    target='blank'
    className='flex flex-col gap-[1rem] lg:gap-[1.25rem] blog-card'
   >
    <div
     className='w-full blog-img'
     style={{ aspectRatio: '1/0.72', overflow: 'hidden' }}
    >
     <img
      src={post?.imageLink}
      alt=''
      loading='lazy'
      className='object-cover w-full h-full transition-all duration-1000'
     />
    </div>
    <div className='flex flex-col gap-[0.75rem] lg:gap-[0.875rem]'>
     <h5 className='md:text-lg lg:text-[1.25rem] font-medium leading-[150%] text-grey'>
      {post?.title}
     </h5>
     <div className='flex items-center gap-[0.75rem]'>
      <p className='text-sm text-gray'>{post?.author}</p>
      <img src={divider.src} alt='' />
      <p className='text-sm text-gray'>{post?.datePublished}</p>
     </div>
    </div>
   </Link>
  </div>
 );
}
