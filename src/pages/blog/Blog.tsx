/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import {
 Header,
 Footer,
 Stack,
 Input,
 Newsletter,
 SectionTitle,
 BlogCard,
} from '@/components';
import LineLong from '@/assets/lineLong2.svg';
import lineShort from '@/assets/section-title-indicator.svg';
import divider from '@/assets/divider.svg';
import Link from 'next/link';
import { extractImageAndExcerpt } from '@/utils/extract';
import { useBlog } from '@/context/BlogContext';



export default function Blog() {
 const [active, setActive] = useState(0);
 const { posts, loading, error } = useBlog();

 if (loading) {
  return <div>Loading...</div>;
 }

 if (error) {
  return <div>{error}</div>;
 }

 return (
  <main>
   <Header active={2} />
   <Stack
    variant='wrapper'
    direction='row'
    className='justify-center mt-[3.5rem]'
   >
    <Stack
     variant='wrapper-sm'
     direction='column'
     className='gap-[2.5rem] md:gap-[3.5rem]'
    >
     <div className='flex w-full items-end flex-wrap gap-[2rem]'>
      <div className='flex-1 basis-[430px] gap-[0.5rem]'>
       <div className='flex items-center gap-[0.5rem]'>
        <img src={lineShort.src} alt='' className='min-[1305px]:hidden' />
        <img src={LineLong.src} alt='' className='max-[1304px]:hidden' />
        <p className='text-sm lg:text-base gradient-text'>BLOG</p>
       </div>
       <h3 className='lg:max-w-[500px] w-[fit-content] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
        Articles and <br /> resources
       </h3>
      </div>
      <div className='flex-1 basis-[430px]'>
       <Input
        adornmentContent='SEARCH'
        endAdournment
        placeholder='Search for articles'
       />
      </div>
     </div>
     <div className='flex flex-wrap items-center gap-[2rem] md:gap-[3rem] lg:gap-[3.5rem]'>
      <div className='flex-1 basis-[385px]'>
       <Link href={`/blog/${encodeURIComponent(posts[0].guid)}`}>
        <img
         src='https://cdn-images-1.medium.com/max/940/1*QFJ4fh-OqAoOAjswwGckIw.jpeg'
         className='lg:w-full object-cover'
         style={{
          aspectRatio: '1/0.90',
         }}
         alt=''
        />
       </Link>
      </div>
      <div className='flex-1 basis-[385px] flex flex-col gap-[0.5rem] md:gap-[1rem]'>
       <p className='text-sm md:text-base text-subtlest'>EDITORS CHOICE</p>

       <h5 className='text-[1.5rem] md:text-[2rem] leading-[150%]'>
        {posts[0].title}
       </h5>

       <p className='text-grey text-sm md:text-base leading-[156%]'>
        {extractImageAndExcerpt(posts[0]['content:encodedSnippet']).excerpt}
       </p>

       <div className='flex items-center gap-[0.75rem]'>
        <p className='text-sm text-gray'>{posts[0].creator}</p>
        <img src={divider.src} alt='' />
        <p className='text-sm text-gray'>{posts[0].pubDate}</p>
       </div>
      </div>
     </div>
    </Stack>
   </Stack>
   <Newsletter />
   <Stack variant='wrapper' className='flex flex-col gap-[3.5rem]'>
    <div className='flex items-center'>
     <div className='flex-1 flex flex-col gap-[0.5rem]'>
      <SectionTitle title='OUR BLOG' />
      <h3 className='max-w-[575px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[100%] font-extrabold'>
       News & Articles
      </h3>
     </div>
     <div
      className='flex-1 hidden lg:flex justify-end gap-[0.75rem]'
      style={{ overflowX: 'auto' }}
     >
      {['All', 'Web 3.0', 'Risk', 'IoT', 'Security', 'Trend'].map(
       (e, index) => (
        <button
         key={Math.random()}
         className={`border border-grey p-[1rem] h-[40px] min-w-[53px] rounded-full text-base flex items-center justify-center font-medium text-subtle transition-all ${
          index === active && 'bg-grey'
         }`}
         onClick={() => setActive(index)}
        >
         {e}
        </button>
       )
      )}
     </div>
    </div>

    <div className='flex flex-wrap justify-center gap-[3.5rem]'>
     {posts.map((post) => {
      const { imgSrc } = extractImageAndExcerpt(post['content:encoded']);
      return <BlogCard key={post.guid} post={post} imgSrc={imgSrc || ''} />;
     })}{' '}
    </div>
   </Stack>
   <Footer />
  </main>
 );
}
