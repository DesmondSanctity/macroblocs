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
		<div className='grow shrink-0 lg:basis-[30vw] p-[4rem] bg-grey rounded-[12px] gradient-border'>
			<h4 className='gray-stroke-text text-[4.5rem] font-bold leading-[120%]'>
				{id}
			</h4>
			<div className='flex flex-col'>
				<h3 className='gradient-text text-[2.25rem] font-bold'>{title}</h3>
				<p className='text-lg text-grey leading-[180%]'>{details}</p>
			</div>
		</div>
	);
}
