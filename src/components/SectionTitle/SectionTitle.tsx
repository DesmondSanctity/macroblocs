/* eslint-disable @next/next/no-img-element */
import React from 'react';
import sectionTitleIndicator from '@/assets/section-title-indicator.svg';
import lineLong from '@/assets/line-2-long.svg';

export default function SectionTitle({
	title,
	variant,
}: {
	title: string;
	variant?: 'long' | 'short';
}) {
	return (
		<div className='flex gap-[1rem] items-center w-[fit-content]'>
			<img
				src={
					// variant === 'long'
					// 	? lineLong.src
					sectionTitleIndicator.src
				}
				alt=''
			/>
			<h5 className='text-sm lg:text-base gradient-text'>{title}</h5>
		</div>
	);
}
