/* eslint-disable @next/next/no-img-element */
import React from 'react';

export default function ValueCard({
	img,
	title,
	details,
}: {
	img: any;
	title: string;
	details: string;
}) {
	return (
		<div className='grow lg:basis-[30vw] p-[2rem] md:p-[3rem] lg:p-[4rem] bg-grey rounded-[12px] gradient-border flex flex-col gap-[1.5rem]'>
			<img
				src={img.src}
				alt=''
				className='w-[5rem]'
			/>
			<div className='flex flex-col'>
				<h3 className='text-[1.5rem] md:text-[1.865rem] lg:text-[2.25rem] font-bold'>
					{title}
				</h3>
				<p className='text-base lg:text-lg text-grey leading-[180%]'>
					{details}
				</p>
			</div>
		</div>
	);
}
