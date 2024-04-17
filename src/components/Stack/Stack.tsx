import React from 'react';
import { HTMLAttributes } from 'react';

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
	variant?: 'container' | 'wrapper';
	direction?: 'row' | 'column';
	flexWrap?: boolean;
}
export default function Stack({ ...props }: StackProps) {
	return (
		<section
			className={`flex 
        ${props.variant === 'wrapper' && 'lg:py-[5rem] lg:px-32 '}
        ${props.variant === 'container' && 'lg:px-32 '}
        ${props.direction === 'column' && 'flex-col '} 
        ${props.className}`}
		>
			{props.children}
		</section>
	);
}
