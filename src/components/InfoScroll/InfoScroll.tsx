/* eslint-disable @next/next/no-img-element */
import React from 'react';
import polygon from '@/assets/polygon-scroll-lg.svg';
import { useState } from 'react';

export default function InfoScroll() {
	const [content1Reiterate, setContent1Reiterate] = useState(false);
	const [content2Reiterate, setContent2Reiterate] = useState(false);
	return (
		<section className='bg-grey py-[2.5rem] info-scroll-container my-[5rem]'>
			<div
				className={`${
					content1Reiterate ? 'scroll-reverse' : 'scroll-forward'
				} flex items-center gap-[4rem]`}
				onAnimationIteration={() =>
					setContent1Reiterate((prev) => !prev)
				}
			>
				<h3 className='leading-[120%] text-[6.37rem] font-bold text-subtle whitespace-nowrap'>
					Build and operate
				</h3>

				<img
					src={polygon.src}
					alt=''
					className='mt-[0.5rem]'
				/>

				<h3 className='leading-[120%] text-[6.37rem] font-bold text-subtle whitespace-nowrap'>
					Web 2 to web 3
				</h3>

				<img
					src={polygon.src}
					alt=''
					className='mt-[0.5rem]'
				/>

				<h3 className='leading-[120%] text-[6.37rem] font-bold text-subtle whitespace-nowrap'>
					Risk scoring
				</h3>
			</div>

			<div
				className={`${
					!content2Reiterate ? 'scroll-reverse' : 'scroll-forward'
				} flex items-center gap-[4rem]`}
				onAnimationIteration={() =>
					setContent2Reiterate((prev) => !prev)
				}
			>
				<h3 className='leading-[120%] text-[6.37rem] font-bold subtle-stroke-text whitespace-nowrap'>
					Transaction Tracking
				</h3>

				<img
					src={polygon.src}
					alt=''
					className='mt-[0.5rem]'
				/>

				<h3 className='leading-[120%] text-[6.37rem] font-bold subtle-stroke-text whitespace-nowrap'>
					Address clustering
				</h3>

				<img
					src={polygon.src}
					alt=''
					className='mt-[0.5rem]'
				/>

				<h3 className='leading-[120%] text-[6.37rem] font-bold subtle-stroke-text whitespace-nowrap'>
					Build and operate
				</h3>
			</div>
		</section>
	);
}
