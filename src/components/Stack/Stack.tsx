import React from 'react';
import { HTMLAttributes } from 'react';

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
	variant?: 'container' | 'wrapper' | 'wrapper-sm';
	direction?: 'row' | 'column';
	flexWrap?: boolean;
}
export default function Stack({ ...props }: StackProps) {
	return (
		<section
			className={`flex 
        ${
			props.variant === 'wrapper' &&
			'lg:py-[5rem] py-[3rem] md:py-[3rem] lg:px-32 md:px-24 px-6 '
		}
        ${props.variant === 'container' && 'lg:px-32 md:px-24 px-6 '}
        ${props.direction === 'column' && 'flex-col '} 
        ${props.variant === 'wrapper-sm' && 'lg:max-w-[990px] xl:max-w-[1200px] w-full '}
        ${props.className}`}
		>
			{props.children}
		</section>
	);
}
