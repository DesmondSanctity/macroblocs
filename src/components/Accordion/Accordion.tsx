/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import accordionMore from '@/assets/accordion-more.svg';

export default function Accordion({
	onMoreClick,
	title,
	details,
	isOpen,
}: {
	onMoreClick: () => void;
	title: string;
	details: string;
	isOpen?: boolean;
}) {
	const [isOpened, setIsOpened] = useState(isOpen);
	return (
  <div
   className='flex flex-col gap-[2rem] min-h-[7rem] md:min-h-[9rem] py-[2rem] md:py-[3rem] border-b border-subtle hover:pl-[2rem] md:hover:pl-[3rem] duration-500 transition-all cursor-pointer'
   onClick={() => setIsOpened((prev) => !prev)}
  >
   <div className='flex items-center justify-between'>
    <h3 className='text-[1.2rem] md:text-[1.5rem] font-semibold text-grey'>
     {title}
    </h3>
    <button
     onClick={onMoreClick}
     className='border rounded-full w-[2.5rem] md:w-[3rem] h-[2.5rem] md:h-[3rem] border-grey flex items-center justify-center'
    >
     <img src={accordionMore.src} alt='' className='w-[1.5rem] md:w-[2rem]' />
    </button>
   </div>

   {isOpened && (
    <p
     className={`max-w-[875px] text-normal text-subtle leading-[160%] ${
      isOpened ? 'textFadeIn' : 'textFadeOut'
     }`}
     style={{ fontSize: '1.4rem' }}
    >
     {details}
    </p>
   )}
  </div>
 );
}
