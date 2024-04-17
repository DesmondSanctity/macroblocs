import React, { HTMLAttributes } from 'react';

export interface InputProps extends HTMLAttributes<HTMLDivElement> {
	flexBasis?: string;
	flexGrow?: string;
	endAdournment?: boolean;
	onAdournmentClick?: () => void;
	adornmentContent?: string;
}

export default function Input({
	className,
	flexBasis,
	flexGrow,
	...props
}: InputProps) {
	return (
		<div
			className={`flex items-center relative shrink-0 ${
				flexBasis && `basis-[${flexBasis}]`
			} ${flexGrow && `grow-[${flexGrow}]`}`}
		>
			<input
				style={{
					background: 'transparent',
					outline: 'none',
					boxShadow: 'none',
				}}
				className={`border-b border-subtle w-full h-[3.5rem] text-base text-subtlest ${className}`}
				{...props}
			/>
			{props.endAdournment && (
				<button
					{...(props.onAdournmentClick && {
						onClick: props.onAdournmentClick,
					})}
					className='absolute bg-gradient h-[2.35rem] px-[1.25rem] right-[0] rounded-[360px] text-sm font-medium'
				>
					{props.adornmentContent}
				</button>
			)}
		</div>
	);
}
