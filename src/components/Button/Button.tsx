import React, { HTMLAttributes } from 'react';

export default function Button({
	className,
	children,
	...props
}: HTMLAttributes<HTMLButtonElement>) {
	return (
		<button
			className={`relative animated-button h-[3rem] text-base z-[1] w-fit ${className}`}
			{...props}
		>
			<div className='absolute btn-animation rounded-full w-[3rem] h-full hover:w-full z-[-1] top-0 left-[0] transition-all duration-500'></div>
			{children}
		</button>
	);
}
