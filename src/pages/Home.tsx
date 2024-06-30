/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
 Accordion,
 AnimatedButton,
 BlogCard,
 Mention,
 Footer,
 Header,
 InfoScroll,
 ProcessCard,
 SectionTitle,
 Stack,
} from '@/components';
import bg from '../../public/macrobloc-video.gif';
import cashInApp from '@/assets/cash-in-app.png';
import blog1 from '@/assets/blog-1.jpg';
import { processes } from '@/data/processes';
import indicatorLeft from '@/assets/indicator-left.svg';
import indicatorRight from '@/assets/indicator-right.svg';
import quote from '@/assets/testimonial-quote.svg';
import avatar from '@/assets/avatar.jpg';
import arrowRight from '@/assets/arrow-right-button.svg';
import arrowLeft from '@/assets/arrow-left-button.svg';
import { infoStats } from '@/data/info-stats';
import { testimonies } from '@/data/testimonials';
import { useBlog } from '@/context/BlogContext';
import { extractImageAndExcerpt } from '@/utils/extract';

export default function Home() {
 const router = useRouter();
 const [activeTestimony, setActiveTestimony] = useState(0);

 const prevTestimony = () => {
  if (activeTestimony === 0) setActiveTestimony(testimonies.length - 1);
  else setActiveTestimony(activeTestimony - 1);
 };
 const nextTestimony = () => {
  if (activeTestimony === testimonies.length - 1) setActiveTestimony(0);
  else setActiveTestimony(activeTestimony + 1);
 };

 const { posts, loading, error } = useBlog();

 if (loading) {
  return <div>Loading...</div>;
 }

 if (error) {
  return <div>{error}</div>;
 }

 return (
  <div className='flex flex-col relative'>
   <Header active={0} />

   {/* hero section */}
   <section
    className='h-screen min-h-[700px] max-h-[800px] mt-[-4.75rem] flex'
    style={{
     backgroundImage: `url('${bg.src}')`,
     backgroundPosition: 'center',
     backgroundSize: 'cover',
    }}
   >
    <div
     className='flex-1 flex items-end justify-bottom px-8 py-9 md:px-24 md:py-9 lg:px-32 lg:py-12'
     style={{
      background: 'linear-gradient(to bottom, #00000000, #000000CC)',
     }}
    >
     <div className='flex flex-col gap-[1.2rem] md:gap-[1.5rem] max-w-[30.5rem]'>
      <h2 className='text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] leading-[100%] font-extrabold text-white'>
       Our technology meets your needs
      </h2>
      <p
       className='text-lg font-medium text-white leading-[160%]'
       style={{ fontSize: '1.4rem' }}
      >
       Our tech solutions empower individuals and businesses to succeed in the
       new age of digital technology.
      </p>

      <AnimatedButton className='px-[1.5rem] w-[fit-content]'>
       EXPLORE OUR SERVICES
      </AnimatedButton>
     </div>
    </div>
   </section>

   {/* mention section */}
   <section className='bg-primary py-[2rem] md:py-[3.5rem] lg:py-[5rem]'>
    <div className='flex flex-col items-center'>
     <div className='flex items-center gap-[1rem]'>
      <img src={indicatorLeft.src} className='max-[410px]:hidden' alt='' />
      <p className='text-sm lg:text-base gradient-text'>MENTIONS</p>
      <img src={indicatorRight.src} className='max-[410px]:hidden' alt='' />
     </div>
     <h3 className=' max-w-[575px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[100%] font-extrabold'>
      As seen in the media
     </h3>
    </div>
    <Mention />
   </section>

   {/* main section */}
   <main className='bg-primary pt-[2rem] md:pt-[3.5rem] lg:pt-[5rem]'>
    {/* into section */}
    <Stack variant='wrapper'>
     <div className='bg-grey flex-1 rounded-[12px] px-[2rem] md:px-[2.5rem] py-[2.5rem] md:py-[3.5rem] lg:py-[5rem] flex items-center flex-wrap gap-[2rem] md:gap-[3rem] lg:gap-[5rem] justify-center'>
      <div className='flex-[4] flex justify-center md:max-w-[450px] basis-[250px]'>
       <img src={cashInApp.src} className='max-[840px]:max-w-[250px]' alt='' />
      </div>
      <div className='flex-[5] md:max-w-[500px] gap-[1.5rem] md:gap-[2rem] flex flex-col basis-[310px]'>
       <SectionTitle title='OUR FLAGSHIP PRODUCT' />
       <h3 className='text-[1.5rem] md:text-[2rem] lg:text-[2.81rem] font-extrabold leading-[120%] mt-[-0.75rem]'>
        Nigeria's first automated crypto-to-naira app
       </h3>
       <p
        className='text-base leading-[156%] text-subtle'
        style={{ fontSize: '1.4rem' }}
       >
        Our flagship product, Cash-in App, is Nigeria’s first automated
        Crypto-to-Naira App. This innovative solution automatically converts
        user's cryptocurrency assets into Naira and instantly transfers it to
        their bank account, offering unparalleled simplicity, efficiency and
        security in crypto liquidations
       </p>

       <AnimatedButton
        className='text-base font-medium px-[1.5rem] w-[fit-content]'
        onClick={() => window.open('https://cash-in.app', '_blank')}
       >
        LEARN MORE
       </AnimatedButton>
      </div>
     </div>
    </Stack>

    {/* blog */}
    <Stack
     variant='wrapper'
     className='flex flex-col gap-[2rem] md:gap-[3.125rem]'
    >
     <div className='flex items-center'>
      <div className='flex-1 flex flex-col gap-[1.25rem]'>
       <SectionTitle title='ABOUT US' />
       <h3 className='max-w-[575px] w-[fit-content] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
        Learn more about <br /> Macroblocs
       </h3>
      </div>
      <div className='flex-1 flex justify-end max-[600px]:hidden'>
       <AnimatedButton
        className='px-[1.5rem]'
        onClick={() => router.push('/about')}
       >
        READ MORE
       </AnimatedButton>
      </div>
     </div>

     <div className='flex flex-wrap items-center gap-[2rem] md:gap-[3rem] lg:gap-[3.5rem]'>
      <div className='flex-1 basis-[385px]'>
       <img
        src={blog1.src}
        className='lg:w-full object-cover'
        style={{
         aspectRatio: '1/0.90',
         height: '300px',
         width: '600px',
        }}
        alt=''
       />
      </div>
      <div className='flex-1 basis-[385px]'>
       <p
        className='text-subtle text-base leading-[200%]'
        style={{ fontSize: '1.4rem' }}
       >
        Since our establishment in September 2022, Macroblocs has been committed
        to crafting and managing integrated technology products for Africa’s
        diverse business landscape. Our mission is to empower users through
        accessible and inclusive technology solutions, unlocking digital
        resource potential and driving growth for individuals and businesses.
       </p>
      </div>
     </div>

     {/* <div className='flex gap-[1rem] flex-wrap items-center justify-between'>
						{infoStats.map((e) => (
							<div
								key={Math.random()}
								className='flex flex-col gap-0 basis-[40vw] md:basis-[250px]'
							>
								<h3 className='text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] font-bold stroke-text leading-[normal]'>
									{e.value}
								</h3>
								<p className='text-subtle text-sm md:text-base lg:text-lg mt-[-0.5rem]'>
									{e.detail}
								</p>
							</div>
						))}
					</div> */}
    </Stack>

    {/* info scroll */}
    <InfoScroll />

    {/* services */}
    <Stack variant='wrapper' className='flex flex-col gap-[3.125rem]'>
     <div className='flex items-center'>
      <div className='flex-1 flex flex-col'>
       <SectionTitle title='OUR WORKS' />
       <h3 className='max-w-[575px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[100%] font-extrabold'>
        What we do
       </h3>
      </div>
      <div className='flex-1 hidden md:flex justify-end'>
       <AnimatedButton
        className='px-[1.5rem]'
        onClick={() => router.push('/services')}
       >
        READ MORE
       </AnimatedButton>
      </div>
     </div>
     <div>
      <Accordion
       details='Our flagship product, Cash-in App, stands as Nigeria’s first automated Crypto-to-Naira App.'
       onMoreClick={() => router.push('/product')}
       title='Our Products'
      />
      <Accordion
       details='We offer consultancy services in the areas of blockchain technology and digital transformation.'
       onMoreClick={() => router.push('/services')}
       title='Our Services'
      />
     </div>
    </Stack>

    {/* process */}
    <Stack variant='wrapper' className='flex flex-col gap-[3.125rem]'>
     <div className='flex items-center'>
      <div className='flex-1 flex flex-col'>
       <SectionTitle title='OUR PROCESSES' />
       <h3 className='max-w-[735px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
        The unique process that defines how we work
       </h3>
      </div>
     </div>

     <div className='flex flex-wrap gap-[3.5rem]'>
      {processes.map((e, index) => {
       return (
        <ProcessCard
         details={e.details}
         id={index + 1}
         title={e.title}
         key={Math.random()}
        />
       );
      })}
     </div>
    </Stack>

    {/* testimonials */}
    <Stack
     variant='wrapper'
     className='flex flex-col gap-[2.5rem] md:gap-[3.5rem] items-center'
    >
     <div className='flex flex-col items-center'>
      <div className='flex items-center gap-[1rem]'>
       <img src={indicatorLeft.src} className='max-[410px]:hidden' alt='' />
       <p className='text-sm lg:text-base gradient-text'>TESTIMONIALS</p>
       <img src={indicatorRight.src} className='max-[410px]:hidden' alt='' />
      </div>
      <h3 className='max-w-[575px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[100%] font-extrabold'>
       What our users say
      </h3>
     </div>

     <div className='lg:w-[49rem] md:w-[40rem] lg:px-[5rem] md:px-[3.5rem] px-[1.5rem] py-[1rem] md:py-[2rem] lg:py-[3rem] rounded-[12px] bg-grey flex flex-col gap-[1.5rem] md:gap-[2rem]'>
      <img
       src={quote.src}
       className='md:w-[3.6rem] lg:w-[4.6rem] w-[2.5rem]'
       alt=''
      />

      {testimonies && testimonies.length > 0 && (
       <div>
        <p className='text-base md:text-lg lg:text-[1.25rem] leading-[160%]'>
         {testimonies[activeTestimony].testimony}
        </p>

        <div className='flex items-center justify-between'>
         <div className='flex gap-[0.75rem] items-center mt-[1.5rem]'>
          <img
           src={testimonies[activeTestimony].avatar}
           className='border-primary border rounded-full md:w-[4.5rem] object-cover w-[3.75rem] h-[3.75rem] md:h-[4.5rem]'
           alt=''
          />
          <div className='flex flex-col'>
           <h5 className='text-sm md:text-base lg:text-lg font-semibold'>
            {testimonies[activeTestimony].author}
           </h5>
           <p className='text-xs md:text-sm'>
            {testimonies[activeTestimony].title}
           </p>
          </div>
         </div>

         <div className='flex gap-[1.5rem] items-center mt-[1.5rem]'>
          <button
           className='w-[2.5rem] h-[2.5rem] md:w-[3rem] md:h-[3rem] rounded-full border flex items-center justify-center'
           onClick={() => prevTestimony()}
          >
           <img src={arrowLeft.src} className='w-[1.5rem] md:w-[2rem]' alt='' />
          </button>

          <button
           className='w-[2.5rem] h-[2.5rem] md:w-[3rem] md:h-[3rem] rounded-full border flex items-center justify-center'
           onClick={() => nextTestimony()}
          >
           <img
            src={arrowRight.src}
            className='w-[1.5rem] md:w-[2rem]'
            alt=''
           />
          </button>
         </div>
        </div>
       </div>
      )}
     </div>
    </Stack>

    {/* blog */}
    <Stack variant='wrapper' className='flex flex-col gap-[3.5rem]'>
     <div className='flex items-center'>
      <div className='flex-1 flex flex-col'>
       <SectionTitle title='OUR BLOG' />
       <h3 className='max-w-[575px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[100%] font-extrabold'>
        News & Articles
       </h3>
      </div>
      <div className='flex-1 hidden md:flex justify-end'>
       <AnimatedButton
        className='px-[1.5rem]'
        onClick={() => router.push('/blog')}
       >
        BROWSE ALL ARTICLES
       </AnimatedButton>
      </div>
     </div>

     <div className='flex flex-wrap justify-center gap-[3.5rem]'>
      {posts.slice(0, 3).map((post) => {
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
   </main>
   <Footer />
  </div>
 );
}
