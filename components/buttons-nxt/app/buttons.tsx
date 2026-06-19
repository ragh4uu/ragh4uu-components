import React from 'react'

function Buttons() {
  return (
    <button className='shadow-md shadow-black/10 ring-1 ring-black/10 py-2.5 text-[16px] text-black rounded-[25px] relative pl-10 cursor-pointer bg-neutral-200 flex tracking-tight items-center gap-2 pr-3 group'>
        <Image />
        <div className='absolute inset-0 bg-white rounded-[25px] [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0%_0_0)] transition-[clip-path] duration-300 ease-out' />
        <span className='inline-block group-hover:-translate-x-4 font-sans text-black transition-transform duration-300'>Do Not Disturb</span>
        <p></p>
        </button>
  )
}

export default Buttons

const Image = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" 
         className="size-6 pl-2 group-hover:left-[calc(100%-2rem)]
          group-hover:transform group-hover:rotate-360 ease-out absolute left-0 inset-y-0 my-auto z-20 transition-all duration-300">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
</svg>

       

    )

}

