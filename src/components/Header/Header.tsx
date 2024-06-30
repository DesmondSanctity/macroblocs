/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import Logo from '@/assets/logo.svg';
import { nav } from '@/data/nav';
import Link from 'next/link';
import LinkPolygon from '@/assets/link-polygon.svg';
import ActiveLinkPolygon from '@/assets/active-link-polygon.svg';
import Menu from '@/assets/menu.svg';
import ArrowDown from '@/assets/arrow-down.svg';
import ArrowDownActive from '@/assets/arrow-down-active.svg';

const Header: React.FC<{ active: number }> = ({ active }) => {
 const [isMenuOpen, setIsMenuOpen] = useState(false);

 const toggleMenu = () => {
  setIsMenuOpen(!isMenuOpen);
 };

 const closeMenu = () => {
  setIsMenuOpen(false);
 };

 return (
  <nav
   className={`sticky top-[1rem] mx-[1rem] h-[4.75rem] z-[20] bg-[#00000033] md:px-[4.5rem] lg:px-[6.25rem] px-[1rem] flex items-center justify-between ${
    !isMenuOpen ? 'rounded-[12px]' : ''
   }`}
   style={{
    backdropFilter: 'blur(3px)',
   }}
  >
   <Link href='/'>
    <div>
     <img alt='Logo' src={Logo.src} loading='lazy' className='w-[9rem]' />
    </div>
   </Link>

   {/* Hidden on large screens, visible on small screens */}
   <button
    className='lg:hidden w-[2.5rem] md:w-[3rem] flex items-center justify-center h-[2.5rem] md:h-[3rem] rounded-full bg-[#2D303599]'
    onClick={toggleMenu}
   >
    <img
     src={isMenuOpen ? Menu.src : Menu.src}
     alt='Menu'
     className='w-[1.5rem]'
    />
   </button>

   {/* Menu items */}
   <ul
    className={`text-white list none gap-8 lg:flex ${
     isMenuOpen
      ? 'flex fixed top-[4.75rem] left-0 right-0 bg-[#00000033] flex-col h-[500%] transition-transform duration-300 transform translate-x-0'
      : 'hidden'
    }`}
   >
    {nav.map((e, index) => (
     <li key={e.path}>
      <Link href={e.path}>
       <div
        className={`${
         active === index
          ? 'font-semibold text-primary'
          : 'font-normal text-white'
        } text-sm flex items-center gap-[0.5rem] ml-5 mt-2`}
        onClick={closeMenu} // Close menu on item click
       >
        <img
         src={active === index ? ActiveLinkPolygon.src : LinkPolygon.src}
         alt='Link Icon'
        />
        {e.title}
        {e.subnav && (
         <img
          src={active === index ? ArrowDownActive.src : ArrowDown.src}
          alt='Subnav Icon'
          className='w-[1rem]'
         />
        )}
       </div>
      </Link>
     </li>
    ))}
   </ul>
  </nav>
 );
};

export default Header;
