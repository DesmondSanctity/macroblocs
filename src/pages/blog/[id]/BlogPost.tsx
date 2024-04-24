/* eslint-disable @next/next/no-img-element */
import React from 'react';
import {
	Header,
	Footer,
	Stack,
	Newsletter,
	SectionTitle,
	BlogCard,
	AnimatedButton,
} from '@/components';
import Blog3 from '@/assets/blog-3.jpg';
import user from '@/assets/user.jpg';

const blogContent = [
	{
		title: 'What is risk scoring?',
		content:
			'We offer comprehensive transaction tracking services, enabling clients to monitor and analyze blockchain transactions in real-time. Our advanced analytics tools provide valuable insights into transaction history, patterns, and trends, empowering businesses to make informed decisions and mitigate risks effectively.',
	},
	{
		title: 'Benefits of risk scoring',
		content:
			'We offer comprehensive transaction tracking services, enabling clients to monitor and analyze blockchain transactions in real-time. Our advanced analytics tools provide valuable insights into transaction history, patterns, and trends, empowering businesses to make informed decisions and mitigate risks effectively',
	},
	{
		title: 'The process',
		content:
			'We offer comprehensive transaction tracking services, enabling clients to monitor and analyze blockchain transactions in real-time. Our advanced analytics tools provide valuable insights into transaction history, patterns, and trends, empowering businesses to make informed decisions and mitigate risks effectively. ',
	},
	{
		title: 'How to transform to web 3.0',
		content:
			'We offer comprehensive transaction tracking services, enabling clients to monitor and analyze blockchain transactions in real-time. Our advanced analytics tools provide valuable insights into transaction history, patterns, and trends, empowering businesses to make informed decisions and mitigate risks effectively.',
	},
	{
		title: 'Conclusion',
		content:
			'We offer comprehensive transaction tracking services, enabling clients to monitor and analyze blockchain transactions in real-time. Our advanced analytics tools provide valuable insights into transaction history, patterns, and trends, empowering businesses to make informed decisions and mitigate risks effectively.',
	},
];

export default function BlogPost() {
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
					className='gap-[0.5rem]'
				>
					<SectionTitle title='IN WEB3.0  |  8 MINS READ  |  MAR 15, 2024' />
					<h3 className='text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
						A guide innovative risk scoring solutions in the digital
						era
					</h3>
					<img
						src={Blog3.src}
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
								Gideon Ogunkola
							</h4>
							<p className='text-sm md:text-base text-subtlest'>
								Author
							</p>
						</div>
					</div>
					<div className='py-[3rem] md:py-[5rem] lg:py-[7.5rem] flex flex-wrap gap-[3.5rem]'>
						<div className='grow basis-[272px]'>
							<h5 className='text-[1rem] md:text-[1.25rem] font-semibold'>
								In this article
							</h5>
							<div className='flex flex-col gap-[0.5rem] mt-[0.75rem] md:mt-[1.5rem]'>
								{blogContent.map((e) => (
									<p
										key={Math.random()}
										className='text-sm md:text-base text-subtle'
									>
										{e.title}
									</p>
								))}
							</div>
						</div>
						<div className='grow basis-[662px] flex flex-col gap-[2rem] md:gap-[2.75rem] lg:gap-[4rem]'>
							{blogContent.map((e) => (
								<div
									key={Math.random()}
									className='flex flex-col gap-[0.75rem] md:gap-[1rem]'
								>
									<h5 className='text-[1.25rem] md:text-[1.5rem] font-bold'>
										{e.title}
									</h5>
									<p className='text-sm md:text-base leading-[160%] text-grey'>
										{e.content}
									</p>
								</div>
							))}
						</div>
					</div>
				</Stack>
			</Stack>
			<Newsletter />
			<Stack
				variant='wrapper'
				className='flex flex-col gap-[3.5rem]'
			>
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
					{[{}, {}, {}].map((e) => (
						<BlogCard key={Math.random()} />
					))}
				</div>
			</Stack>
			<Footer />
		</main>
	);
}
