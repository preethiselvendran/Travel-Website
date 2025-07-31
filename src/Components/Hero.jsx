import React, { useState } from 'react'
import { BiSearchAlt2 } from "react-icons/bi";
import { GiHamburgerMenu } from "react-icons/gi";
import { VscChromeClose } from "react-icons/vsc";
import { MdFlight, MdOutlineArrowCircleRight } from "react-icons/md";
import travel from '../assets/travel.png';

const Hero = () => {
  return (
   <div className='relative container mx-auto pt-[100px] space-y-5'>
        <div className='flex flex-col lg:flex-row items-center justify-between'>
        <div className='' data-aos="fade-right">
          <p className='text-md font-semibold'>Best Destinations Around the World</p>
          <h1 className='text-5xl lg:text-7xl font-Carattere'>
              Travel, enjoy<br/>
              and live a new<br />
              and full life.
          </h1>
           <p>Book your trip with ease and explore the world 
           without limits. <br /> Enjoy personalized planning and 
           unforgettable experiences every step of the way.</p>
      
           <button className='flex gap-2 items-center mt-5 px-8 py-2 bg-amber-500 shadow-xl rounded-md 
           hover:bg-black hover:text-white transition duration-300' >
      
            Let's Go Now <MdOutlineArrowCircleRight  className='size-5'/>
      
           </button>
        </div>
      
       <div className='' data-aos="fade-left">
        <img src={travel} alt='travel img'  />
       </div>
      
      
      </div>
      </div>
      
      








  )
}

export default Hero
