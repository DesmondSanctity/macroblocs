/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Stack from '../Stack';
import logo from '@/assets/logo.svg';
import Link from 'next/link';
import { socials } from '@/data/socials';
import { footerLinks } from '@/data/footer-links';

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
			<Stack variant='container'>
				<Stack className='py-[3.5rem] border-r border-subtle flex-[0.645]'>
					{footerLinks.map((e) => (
						<Stack
							direction='column'
							key={Math.random()}
							className='flex-1 gap-[2rem]'
						>
							<h3 className='font-semibold text-[1.25rem]'>
								{e.sectName}
							</h3>
							<ul className='list-none flex flex-col gap-[1.25rem]'>
								{e.sectLinks.map((e) => (
									<li key={Math.random()}>
										<Link href={e.path} className='text-subtle text-base'>{e.name}</Link>
									</li>
								))}
							</ul>
						</Stack>
					))}
				</Stack>
				<Stack className='py-[3.5rem] flex-[0.355]'></Stack>
			</Stack>
			<Stack
				variant='container'
				className='border-t border-subtle py-[2.1rem] gap-[1.5rem]'
			>
				<p className='text-subtlest text-sm mr-auto'>
					Copyright © 2024
				</p>

				<Link href={''}>
					<p className='text-subtlest text-sm'>Terms</p>
				</Link>

				<Link href={''}>
					<p className='text-subtlest text-sm'>Privacy policy</p>
				</Link>
			</Stack>
		</footer>
	);
}
