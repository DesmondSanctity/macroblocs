import React from 'react';

export default function ProcessCard({
	id,
	title,
	details,
}: {
	id: number;
	title: string;
	details: string;
}) {
	return (
		<div className='grow lg:basis-[30vw] p-[2rem] md:p-[3rem] lg:p-[4rem] bg-grey rounded-[12px] gradient-border'>
			<h4 className='gray-stroke-text text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] font-bold leading-[120%]'>
				{id}
			</h4>
			<div className='flex flex-col'>
				<h3 className='gradient-text text-[1.5rem] md:text-[1.865rem] lg:text-[2.25rem] font-bold'>{title}</h3>
				<p className='text-base lg:text-lg text-grey leading-[180%]'>{details}</p>
			</div>
		</div>
	);
}
