/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import ReactHtmlParser from 'react-html-parser';
import {
 Header,
 Footer,
 Stack,
 Newsletter,
 SectionTitle,
 BlogCard,
 AnimatedButton,
} from '@/components';
import user from '@/assets/user.jpg';
import { useBlog } from '@/context/BlogContext';
import { extractHeadings, extractImageAndExcerpt } from '@/utils/extract';


const BlogPost: React.FC = () => {
 const { posts } = useBlog();
 const router = useRouter();
 const [headings, setHeadings] = useState<
  { id: string; text: string; level: number }[]
 >([]);
 const { id } = router.query;
 const post = posts.find((p) => p.guid === id);

 if (!post) {
  return <div>Post not found</div>;
 }

 const title = 'IN WEB3.0  |  8 MINS READ  |' + ' ' + post?.pubDate;
 return (
  <main>
   <Header active={2} />
   <Stack
    variant='wrapper'
    direction='row'
    className='justify-center mt-[3.5rem]'
   >
    <Stack variant='wrapper-sm' direction='column' className='gap-[0.5rem]'>
     <SectionTitle title={title} />
     <h3 className='text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
      {post?.title}
     </h3>
     <img
      src={'#'}
      alt=''
      className='mt-[2rem] md:mt-[2.75rem] lg:mt-[3.5rem]'
      style={{
       width: '100%',
       maxHeight: '389px',
       objectFit: 'cover',
       objectPosition: 'center',
      }}
     />
     <div className='mt-[0.5rem] md:mt-[1.25rem] lg:mt-[2rem] flex items-center gap-[0.5rem]'>
      <img
       src={user.src}
       alt=''
       className='w-[3.5rem] rounded-full'
       style={{
        aspectRatio: '1/1',
        objectFit: 'cover',
        objectPosition: 'center',
       }}
      />
      <div>
       <h4 className='text-[1.25rem] md:text-[1.5rem] font-bold text-grey'>
        {post?.creator}
       </h4>
       <p className='text-sm md:text-base text-subtlest'>Author</p>
      </div>
     </div>
     <div className='py-[3rem] md:py-[5rem] lg:py-[7.5rem] flex flex-wrap gap-[3.5rem]'>
      {/* <div className='grow basis-[272px]'>
       <h5 className='text-[1rem] md:text-[1.25rem] font-semibold'>
        In this article
       </h5>
       <div className='flex flex-col gap-[0.5rem] mt-[0.75rem] md:mt-[1.5rem]'>
        <TableOfContents headings={headings} />
       </div>
      </div> */}
      <div className='medium-content'>
       <h1>{post.title}</h1>
       {ReactHtmlParser(post['content:encoded'])}
      </div>
     </div>
    </Stack>
   </Stack>
   <Newsletter />
   <Stack variant='wrapper' className='flex flex-col gap-[3.5rem]'>
    <div className='flex items-center'>
     <div className='flex-1 flex flex-col'>
      <SectionTitle title='OUR BLOG' />
      <h3 className='max-w-[575px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[100%] font-extrabold'>
       News & Articles
      </h3>
     </div>
     <div className='flex-1 hidden md:flex justify-end'>
      <AnimatedButton className='px-[1.5rem]'>
       BROWSE ALL ARTICLES
      </AnimatedButton>
     </div>
    </div>

    <div className='flex flex-wrap justify-center gap-[3.5rem]'>
     {posts.map((post) => {
      const { imgSrc } = extractImageAndExcerpt(
       post['content:encoded']
      );
      return (
       <BlogCard
        key={post?.guid}
        post={post}
        imgSrc={imgSrc || ''}
       />
      );
     })}
    </div>
   </Stack>
   <Footer />
  </main>
 );
};

export default BlogPost;
