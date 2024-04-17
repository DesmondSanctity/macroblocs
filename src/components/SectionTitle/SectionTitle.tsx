/* eslint-disable @next/next/no-img-element */
import React from 'react';
import sectionTitleIndicator from '@/assets/section-title-indicator.svg'

export default function SectionTitle({ title }: { title: string }) {
	return (
		<div className='flex gap-[1rem] items-center w-[fit-content]'>
      <img src={sectionTitleIndicator.src} alt="" />
			<h5 className='text-sm lg:text-base gradient-text'>{title}</h5>
		</div>
	);
}
