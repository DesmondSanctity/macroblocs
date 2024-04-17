/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
import React from 'react';
import {
	Header,
	Footer,
	InfoScroll,
	Stack,
	AnimatedButton,
	SectionTitle,
	ProcessCard,
  ValueCard,
} from '@/components';
import blog1 from '@/assets/blog-1.jpg';
import bg from '@/assets/bg-about.png';
import vision from '@/assets/vision.jpg';
import { processes } from '@/data/processes';
import { values } from '@/data/values';

export default function About() {
	return (
		<main className='bg-primary mt-[-4.75rem]'>
			<Header active={1} />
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
						background:
							'linear-gradient(to bottom, rgba(18, 20, 29, 0.4), rgba(18, 20, 29, 0.6), rgba(18, 20, 29, 0.8), #12141d)',
					}}
				>
					<div className='flex flex-col gap-[1.2rem] md:gap-[1.5rem] max-w-[30.5rem]'>
						<h2 className='text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] leading-[100%] font-extrabold text-white'>
							Our technology meets your needs
						</h2>
						<p className='text-lg font-medium text-white leading-[160%]'>
							Empower your business with data-driven solutions.
							From transaction tracking to digital transformation
							consulting, we've got you covered
						</p>

						<AnimatedButton className='px-[1.5rem] w-[fit-content]'>
							EXPLORE OUR SERVICES
						</AnimatedButton>
					</div>
				</div>
			</section>

			<Stack variant='wrapper'>
				<div className='flex flex-wrap items-center gap-[2rem] md:gap-[3rem] lg:gap-[3.5rem]'>
					<div className='flex-1 basis-[385px]'>
						<img
							src={blog1.src}
							className='lg:w-full object-cover'
							style={{
								aspectRatio: '1/0.90',
							}}
							alt=''
						/>
					</div>
					<div className='flex-1 basis-[385px] gap-[3rem] flex flex-col'>
						<p className='text-subtle text-base leading-[156%]'>
							Since our establishment in September 2022,
							Macroblocs has been committed to crafting and
							managing integrated technology products for Africa’s
							diverse business landscape. Our mission is to
							empower users through accessible and inclusive
							technology solutions, unlocking digital resource
							potential and driving growth for individuals and
							businesses. <br /> <br /> As we expand our presence
							across Africa and beyond, our performance-driven
							culture and customer-centric approach remain central
							to our operations. We strive to deliver innovative
							solutions that cater to the evolving needs of our
							diverse clientele, ensuring our continued commitment
							to excellence and user empowerment.
						</p>
						<AnimatedButton className='px-[1.5rem] w-fit'>
							GET IN TOUCH
						</AnimatedButton>
					</div>
				</div>
			</Stack>
			<InfoScroll />
			<Stack
				variant='wrapper'
				className='flex flex-col gap-[2rem] md:gap-[3.125rem]'
			>
				<div className='flex items-center'>
					<div className='flex-1 flex flex-col gap-[0.75rem]'>
						<SectionTitle
							variant='long'
							title='OUR VISION & MISSION'
						/>
						<h3 className='max-w-[575px] w-[fit-content] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
							We are on a quest
						</h3>
					</div>
				</div>

				<div className='flex flex-wrap items-center gap-[2rem] md:gap-[3rem] lg:gap-[3.5rem]'>
					<div className='flex-1 basis-[385px]'>
						<img
							src={vision.src}
							className='lg:w-full object-cover'
							style={{
								aspectRatio: '1/0.90',
							}}
							alt=''
						/>
					</div>
					<div className='flex-1 basis-[385px] flex flex-col gap-[1.5rem]'>
						<p className='text-subtle text-base leading-[156%]'>
							With our vision to be the global partner of choice
							for empowering emerging markets, one digital
							innovation at a time, our mission are as follows:
							<br /> <br />
							To provide technology products and services which
							propel growth in emerging markets. To make digital
							technology products inclusive for all. To empower
							users with confidence, simplicity and elegance
							through innovative mobile technology products and
							services.
						</p>
						<AnimatedButton className='px-[1.5rem] w-fit'>
							CONTACT US
						</AnimatedButton>
					</div>
				</div>
			</Stack>

			<Stack
				variant='wrapper'
				className='flex flex-col gap-[3.125rem]'
			>
				<div className='flex items-center'>
					<div className='flex-1 flex flex-col'>
						<SectionTitle title='OUR VALUES' />
						<h3 className='max-w-[735px] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
							The core values that drive everything we do
						</h3>
					</div>
				</div>

				<div className='flex flex-wrap gap-[3.5rem]'>
					{values.map((e) => {
						return (
							<ValueCard
								details={e.details}
								img={e.img}
								title={e.title}
								key={Math.random()}
							/>
						);
					})}
				</div>
			</Stack>
			<Footer />
		</main>
	);
}
