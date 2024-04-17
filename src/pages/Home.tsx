/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */
import { useEffect, useState } from 'react';
import {
	Accordion,
	AnimatedButton,
	BlogCard,
	Footer,
	Header,
	InfoScroll,
	ProcessCard,
	SectionTitle,
	Stack,
} from '@/components';
import bg from '../../public/bg-hero.jpg';
import cashInApp from '@/assets/cash-in-app.png';
import blog1 from '@/assets/blog-1.jpg';
import { processes } from '@/data/processes';
import indicatorLeft from '@/assets/indicator-left.svg';
import indicatorRight from '@/assets/indicator-right.svg';
import quote from '@/assets/testimonial-quote.svg';
import avatar from '@/assets/avatar.jpg';
import arrowRight from '@/assets/arrow-right-button.svg';
import arrowLeft from '@/assets/arrow-left-button.svg';

export default function Home() {
	return (
		<div className='flex flex-col relative'>
			<Header active={0} />

			{/* hero section */}
			<section
				className=' h-screen min-h-[700px] mt-[-4.75rem] flex'
				style={{
					backgroundImage: `url('${bg.src}')`,
					backgroundPosition: 'center',
					backgroundSize: 'cover',
				}}
			>
				<div
					className='flex-1 flex items-end justify-bottom lg:px-32 lg:py-12'
					style={{
						background:
							'linear-gradient(to bottom, #00000000, #000000CC)',
					}}
				>
					<div className='flex flex-col gap-[1.5rem] max-w-[30.5rem]'>
						<h2 className='text-[3.5rem] leading-[100%] font-extrabold text-white'>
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

			{/* main section */}
			<main className='bg-primary lg:pt-[5rem]'>
				{/* into section */}
				<Stack variant='wrapper'>
					<div className='bg-grey rounded-[12px] px-[2.5rem] py-[5rem] flex items-center gap-[5rem] justify-center'>
						<div className='flex-[4] max-w-[450px]'>
							<img
								src={cashInApp.src}
								alt=''
							/>
						</div>
						<div className='flex-[5] max-w-[500px] gap-[2rem] flex flex-col'>
							<SectionTitle title='OUR FLAGSHIP PRODUCT' />
							<h3 className='text-[2.81rem] font-extrabold leading-[120%] mt-[-0.75rem]'>
								9ja's first automated crypto-to-naira app
							</h3>
							<p className='text-base leading-[156%] text-subtle'>
								Our flagship product, Cash-in App, stands as
								Nigeria’s first automated Crypto-to-Naira App.
								This innovative solution automatically converts
								users' cryptocurrency assets into Naira and
								instantly transfers the latter to the users’
								nominated local bank accounts, offering
								unparalleled simplicity, efficiency and security
								in crypto liquidations.
							</p>

							<AnimatedButton className='text-base font-medium px-[1.5rem] w-[fit-content]'>
								LEARN MORE
							</AnimatedButton>
						</div>
					</div>
				</Stack>

				{/* blog */}
				<Stack
					variant='wrapper'
					className='flex flex-col gap-[3.125rem]'
				>
					<div className='flex items-center'>
						<div className='flex-1 flex flex-col gap-[1.25rem]'>
							<SectionTitle title='ABOUT US' />
							<h3 className='max-w-[575px] text-[3.5rem] leading-[120%] font-extrabold'>
								Learn more about Macroblocs
							</h3>
						</div>
						<div className='flex-1 flex justify-end'>
							<AnimatedButton className='px-[1.5rem]'>
								READ MORE
							</AnimatedButton>
						</div>
					</div>

					<div className='flex items-center gap-[3.5rem]'>
						<div className='flex-1'>
							<img
								src={blog1.src}
								className='w-full h-full object-cover'
								alt=''
							/>
						</div>
						<div className='flex-1'>
							<p className='text-subtle text-base leading-[156%]'>
								Since our establishment in September 2022,
								Macroblocs has been committed to crafting and
								managing integrated technology products for
								Africa’s diverse business landscape. Our mission
								is to empower users through accessible and
								inclusive technology solutions, unlocking
								digital resource potential and driving growth
								for individuals and businesses. <br /> <br /> As
								we expand our presence across Africa and beyond,
								our performance-driven culture and
								customer-centric approach remain central to our
								operations. We strive to deliver innovative
								solutions that cater to the evolving needs of
								our diverse clientele, ensuring our continued
								commitment to excellence and user empowerment.
							</p>
						</div>
					</div>

					<div className='flex gap-[1rem] items-center justify-between'>
						<div className='flex flex-col gap-0'>
							<h3 className='text-[4.5rem] font-bold stroke-text leading-[normal]'>
								02
							</h3>
							<p className='text-subtle text-lg mt-[-0.5rem]'>
								Years of experience
							</p>
						</div>

						<div className='flex flex-col gap-0'>
							<h3 className='text-[4.5rem] font-bold stroke-text leading-[normal]'>
								26
							</h3>
							<p className='text-subtle text-lg mt-[-0.5rem]'>
								Projects done
							</p>
						</div>

						<div className='flex flex-col gap-0'>
							<h3 className='text-[4.5rem] font-bold stroke-text leading-[normal]'>
								100%
							</h3>
							<p className='text-subtle text-lg mt-[-0.5rem]'>
								Customer satisfaction
							</p>
						</div>

						<div className='flex flex-col gap-0'>
							<h3 className='text-[4.5rem] font-bold stroke-text leading-[normal]'>
								16
							</h3>
							<p className='text-subtle text-lg mt-[-0.5rem]'>
								Skilled professionals
							</p>
						</div>
					</div>
				</Stack>

				{/* info scroll */}
				<InfoScroll />

				{/* services */}
				<Stack
					variant='wrapper'
					className='flex flex-col gap-[3.125rem]'
				>
					<div className='flex items-center'>
						<div className='flex-1 flex flex-col'>
							<SectionTitle title='OUR SERVICES' />
							<h3 className='max-w-[575px] text-[3.5rem] leading-[100%] font-extrabold'>
								What we do
							</h3>
						</div>
						<div className='flex-1 flex justify-end'>
							<AnimatedButton className='px-[1.5rem]'>
								READ MORE
							</AnimatedButton>
						</div>
					</div>
					<div>
						<Accordion
							details='Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid quae repellendus nostrum minus numquam, quos animi. Dolores error doloribus provident.'
							onMoreClick={() => console.log('more')}
							title='Transaction Tracking'
						/>
						<Accordion
							details='Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid quae repellendus nostrum minus numquam, quos animi. Dolores error doloribus provident.'
							onMoreClick={() => console.log('more')}
							title='Blockchain consulting services'
						/>
					</div>
				</Stack>

				{/* process */}
				<Stack
					variant='wrapper'
					className='flex flex-col gap-[3.125rem]'
				>
					<div className='flex items-center'>
						<div className='flex-1 flex flex-col'>
							<SectionTitle title='OUR PROCESS' />
							<h3 className='max-w-[735px] text-[3.5rem] leading-[120%] font-extrabold'>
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
					className='flex flex-col gap-[3.5rem] items-center'
				>
					<div className='flex flex-col items-center'>
						<div className='flex items-center gap-[1rem]'>
							<img
								src={indicatorLeft.src}
								alt=''
							/>
							<p className='text-base gradient-text'>
								TESTIMONIALS
							</p>
							<img
								src={indicatorRight.src}
								alt=''
							/>
						</div>
						<h3 className='max-w-[575px] text-[3.5rem] leading-[100%] font-extrabold'>
							What our clients say
						</h3>
					</div>

					<div className='lg:w-[49rem] lg:px-[5rem] lg:py-[3rem] rounded-[12px] bg-grey flex flex-col gap-[2rem]'>
						<img
							src={quote.src}
							className='w-[4.6rem]'
							alt=''
						/>

						<p className='text-[1.25rem] leading-[160%]'>
							Working with Macrobloc has been an amazing
							experience for our team at DevMade. They’ve made
							transaction tracking very effective and productive.
						</p>

						<div className='flex items-center justify-between'>
							<div className='flex gap-[0.75rem] items-center'>
								<img
									src={avatar.src}
									className='border-primary border rounded-full w-[4.5rem] object-cover h-[4.5rem]'
									alt=''
								/>
								<div className='flex flex-col'>
									<h5 className='text-lg font-semibold'>
										Gideon Ogunkola
									</h5>
									<p className='text-sm'>
										VP of Design at Agency
									</p>
								</div>
							</div>

							<div className='flex gap-[1.5rem] items-center'>
								<button className='w-[3rem] h-[3rem] rounded-full border flex items-center justify-center'>
									<img
										src={arrowLeft.src}
										className='w-[2rem]'
										alt=''
									/>
								</button>

								<button className='w-[3rem] h-[3rem] rounded-full border flex items-center justify-center'>
									<img
										src={arrowRight.src}
										className='w-[2rem]'
										alt=''
									/>
								</button>
							</div>
						</div>
					</div>
				</Stack>

				{/* blog */}
				<Stack
					variant='wrapper'
					className='flex flex-col gap-[3.5rem]'
				>
					<div className='flex items-center'>
						<div className='flex-1 flex flex-col'>
							<SectionTitle title='OUR BLOG' />
							<h3 className='max-w-[575px] text-[3.5rem] leading-[100%] font-extrabold'>
								News & Articles
							</h3>
						</div>
						<div className='flex-1 flex justify-end'>
							<AnimatedButton className='px-[1.5rem]'>
								BROWSE ALL ARTICLES
							</AnimatedButton>
						</div>
					</div>

					<div className='flex flex-wrap justify-center gap-[3.5rem]'>
						{[{}, {}, {}].map((e) => (
							<BlogCard key={Math.random()} />
						))}
					</div>
				</Stack>
			</main>
			<Footer />
		</div>
	);
}
