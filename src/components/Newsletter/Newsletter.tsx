/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Stack from '../Stack';
import email from '@/assets/newsletter.svg';
import Input from '../Input';
import sectionTitleIndicator from '@/assets/section-title-indicator.svg';

export default function Newsletter() {
	return (
		<div className='bg-grey'>
			<Stack
				variant='wrapper'
				direction='row'
				className='items-center justify-center flex-wrap gap-[2rem] md:gap-[3rem] lg:gap-[5rem]'
			>
				<img
					src={email.src}
					alt=''
					className='w-full'
					style={{
						aspectRatio: '1/0.86',
						maxWidth: 380,
					}}
				/>
				<div className='flex flex-col gap-[0.5rem] w-full max-w-[447px]'>
					{/* <SectionTitle title='OUR NEWSLETTER' /> */}
					<div className='flex items-center gap-[1rem] max-[1120px]:justify-center'>
						<img
							src={sectionTitleIndicator.src}
							alt=''
              className='max-[1120px]:hidden'
						/>
						<p className='text-sm lg:text-base gradient-text'>
							OUR NEWSLETTER
						</p>
					</div>
					<h3 className='text-[1.75rem] max-[1120px]:text-center md:text-[2.5rem] lg:text-[3rem] leading-[120%] font-extrabold mb-[2.5rem]'>
						Subscribe for more
						<br /> updates
					</h3>
					<Input
						placeholder='Your email'
						endAdournment
						adornmentContent='SUBSCRIBE'
					/>
					<p className='text-sm text-subtlest leading-[160%] mt-[0.5rem]'>
						Our expertise and passion for our work distinguish us
						from other blockchain service providers.
					</p>
				</div>
			</Stack>
		</div>
	);
}
