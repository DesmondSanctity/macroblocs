/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Logo from '@/assets/logo.svg';
import { nav } from '@/data/nav';
import Link from 'next/link';
import LinkPolygon from '@/assets/link-polygon.svg';
import ActiveLinkPolygon from '@/assets/active-link-polygon.svg';
import Menu from '@/assets/menu.svg';
import ArrowDown from '@/assets/arrow-down.svg';
import ArrowDownActive from '@/assets/arrow-down-active.svg';

export default function Header({ active }: { active: number }) {
	return (
		<nav
			className='sticky top-[1rem] mx-[1rem] h-[4.75rem] z-[20] bg-[#00000033] md:px-[4.5rem] lg:px-[6.25rem] px-[1rem] flex items-center justify-between rounded-[12px]'
			style={{
				backdropFilter: 'blur(3px)',
			}}
		>
			<img
				alt=''
				src={Logo.src}
				loading='lazy'
				className='w-[9rem]'
			/>

			<ul className='text-white list none gap-8 hidden lg:flex'>
				{nav.map((e, index) => {
					return (
						<li key={e.path}>
							<Link
								className={`${
									active === index
										? 'font-semibold text-primary'
										: 'font-normal text-white'
								} text-sm flex items-center gap-[0.5rem]`}
								href={e.path}
							>
								<img
									src={
										active === index
											? ActiveLinkPolygon.src
											: LinkPolygon.src
									}
									alt=''
								/>
								{e.title}
								{e.subnav && (
									<img
										src={
											active === index
												? ArrowDownActive.src
												: ArrowDown.src
										}
										alt=''
										className='w-[1rem]'
									/>
								)}
							</Link>
						</li>
					);
				})}
			</ul>

			{/* <div className='w-[2.5rem] md:w-[3rem] flex items-center justify-center h-[2.5rem] md:h-[3rem]'></div> */}

			<button className='lg:hidden w-[2.5rem] md:w-[3rem] flex items-center justify-center h-[2.5rem] md:h-[3rem] rounded-full bg-[#2D303599]'>
				<img
					src={Menu.src}
					alt=''
					className='w-[1.5rem]'
				/>
			</button>
		</nav>
	);
}
