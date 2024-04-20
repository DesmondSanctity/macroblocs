/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Stack from '../Stack';
import logo from '@/assets/logo.svg';
import Link from 'next/link';
import { socials } from '@/data/socials';
import { footerLinks } from '@/data/footer-links';
import Input from '../Input';

export default function Footer() {
	return (
		<footer className='bg-primary lg:pt-[5rem]'>
			<Stack
				variant='container'
				flexWrap
				className='py-[1.5rem] border-t border-b border-subtle items-center justify-between'
			>
				<img
					src={logo.src}
					className='w-[8.9rem]'
					alt=''
				/>
				<Stack className='items-center gap-[1.25rem]'>
					{socials.map((e) => (
						<Link
							href={e.link}
							key={Math.random()}
						>
							<img
								src={e.logo.src}
								alt=''
							/>
						</Link>
					))}
				</Stack>
			</Stack>
			<Stack
				variant='container'
				className='flex-wrap'
			>
				<Stack className='py-[3.5rem] min-[1214px]:border-r border-subtle flex-[0.645] basis-[630px] grow'>
					{footerLinks.map((e, index) => (
						<Stack
							direction='column'
							key={Math.random()}
							className={`flex-1 gap-[2rem] ${
								index === 2 && 'max-[1214px]:hidden'
							}`}
						>
							<h3 className='font-semibold text-[1.25rem]'>
								{e.sectName}
							</h3>
							<ul className='list-none flex flex-col gap-[1.25rem]'>
								{e.sectLinks.map((e) => (
									<li key={Math.random()}>
										<Link
											href={e.path}
											className='text-subtle text-base'
										>
											{e.name}
										</Link>
									</li>
								))}
							</ul>
						</Stack>
					))}
				</Stack>
				<Stack className='py-[3.5rem] flex-wrap flex-[0.355] min-[1214px]:pl-[3.5rem] basis-[360px] max-[1214px]:pt-0 grow gap-y-[3.5rem]'>
					{footerLinks.map((e, index) => (
						<Stack
							direction='column'
							key={Math.random()}
							className={`flex-1 gap-[2rem] basis-[270px] ${
								index !== 2 ? 'hidden' : 'min-[1214px]:hidden'
							}`}
						>
							<h3 className='font-semibold text-[1.25rem]'>
								{e.sectName}
							</h3>
							<ul className='list-none flex flex-col gap-[1.25rem]'>
								{e.sectLinks.map((e) => (
									<li key={Math.random()}>
										<Link
											href={e.path}
											className='text-subtle text-base'
										>
											{e.name}
										</Link>
									</li>
								))}
							</ul>
						</Stack>
					))}
					<Stack
						direction='column'
						className='flex-1 gap-[2rem] min-[1214px]:max-w-[430px] basis-[270px]'
					>
						<h3 className='font-semibold text-[1.25rem]'>
							Subscribe
						</h3>

						<div>
							<Input
								placeholder='Your Email'
								endAdournment
								adornmentContent='SUBSCRIBE'
								onAdournmentClick={() => console.log('click')}
							/>
						</div>

						<p className='text-subtlest text-sm leading-[150%]'>
							Our expertise and passion for our work distinguish
							us from other blockchain service providers.
						</p>
					</Stack>
				</Stack>
			</Stack>
			<Stack
				variant='container'
				className='border-t border-subtle py-[2.1rem] gap-[1.5rem]'
			>
				<p className='text-subtlest text-sm mr-auto'>
					Copyright © 2024
				</p>

				<Link href={'/terms'}>
					<p className='text-subtlest text-sm'>Terms</p>
				</Link>

				<Link href={'/privacy-policy'}>
					<p className='text-subtlest text-sm'>Privacy policy</p>
				</Link>
			</Stack>
		</footer>
	);
}
