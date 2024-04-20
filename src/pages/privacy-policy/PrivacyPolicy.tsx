import React from 'react';
import { Footer, Header, Stack, SectionTitle } from '@/components';
import { terms } from '@/data/legals';

export default function PrivacyPolicy() {
	return (
		<main>
			<Header active={10} />
			<Stack
				variant='wrapper'
				className='justify-center mt-[3rem]'
			>
				<div className='flex flex-col max-w-[780px] w-full gap-[2rem]'>
					<div className='flex-1 flex flex-col gap-[0.25rem]'>
						<SectionTitle title='POLICY' />
						<h3 className='max-w-[575px] w-[fit-content] text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[120%] font-extrabold'>
							Privacy Policy
						</h3>
					</div>
					<div className='flex flex-col gap-[2rem]'>
						{terms.map((e) => (
							<div
								key={Math.random()}
								className='flex flex-col gap-[1rem]'
							>
								<h5 className='text-[1.25rem] md:text-[1.5rem] font-medium'>
									{e.name}
								</h5>
								<p className='text-sm md:text-base text-subtle'>
									{e.details}
								</p>
							</div>
						))}
					</div>
				</div>
			</Stack>
			<Footer />
		</main>
	);
}
