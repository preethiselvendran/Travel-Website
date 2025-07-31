import React from 'react'
import banner2 from '../assets/banner2.jpg';

import { Splide, SplideSlide } from '@splidejs/react-splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'; 
import '@splidejs/react-splide/css';
import { EffectCards, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cards';

import galleryimg from '../assets/galleryimg.jpg';
import galleryimg1 from '../assets/galleryimg1.jpg';
import galleryimg2 from '../assets/galleryimg2.jpg';
import galleryimg3 from '../assets/galleryimg3.jpg';

import { BiCreditCard } from "react-icons/bi";
import { FaSimCard } from "react-icons/fa";
import { BiSolidBadgeCheck } from "react-icons/bi";

import bali1 from '../assets/bali1.jpg';
import london1 from '../assets/london1.jpg';
import maldives1 from '../assets/maldives1.jpg';
import paris from '../assets/paris.jpg';


const Tour = () => {
  return (
    <div id='Tour'>
  <div className='relative'>
  <img src={banner2} alt='' className='w-full h-[600px] md:h-[500px] object-cover' />

  {/* Centered Overlay Content */}
  <div className='absolute inset-0 flex items-center justify-center px-4'>
    <div className='text-white text-center max-w-3xl space-y-4 '>
      <h1 className='text-3xl md:text-5xl font-bold'>Trip Search Result</h1>
      <p className='text-lg md:text-xl'>
        Travel isn’t just about places — it’s about stories. <br />
        Discover tailored experiences that awaken your wanderlust.
      </p>
      <button className='bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg shadow-md'>
        Explore More
      </button>
    </div>
  </div>
</div>

 <div className="mt-10 container mx-auto">
  {/* Top filter header */}
  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 border border-stone-200 py-3 px-4 rounded-lg">
    <h1 className="text-2xl font-bold">Criteria</h1>
    <button className="border border-stone-200 px-8 py-2 rounded-lg bg-purple-600 text-white">
      Clear All
    </button>
    <div className="flex items-center gap-5 ml-auto">
      <h1 className="text-lg font-semibold">Sort:</h1>
      <BiCreditCard />
      <FaSimCard />
    </div>
  </div>

  {/* Main content: filter + cards */}
  <div className="mt-10 grid grid-cols-1 lg:grid-cols-4 gap-10">
    {/* Left Filters Column */}
    <div className="space-y-8 col-span-1">
      {/* Destination Filter */}
      <div className="space-y-3">
        <h1 className="text-lg font-semibold">Destination</h1>
        {[
          { name: "Canada", count: 2 },
          { name: "Emirates", count: 2 },
          { name: "France", count: 1 },
          { name: "Europe", count: 2 },
        ].map((item, index) => (
          <div key={index}>
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                {item.name}
              </label>
              <span>{item.count}</span>
            </div>
            <hr className="mt-2" />
          </div>
        ))}
      </div>

      {/* Activities Filter */}
      <div className="space-y-3">
        <h1 className="text-lg font-semibold">Activities</h1>
        {[
          { name: "Boating", count: 7 },
          { name: "City Tour", count: 8 },
          { name: "Kayaking", count: 7 },
          { name: "Nayagr Falls", count: 6 },
        ].map((item, index) => (
          <div key={index}>
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                {item.name}
              </label>
              <span>{item.count}</span>
            </div>
            <hr className="mt-2" />
          </div>
        ))}
      </div>

      {/* Trip Types Filter */}
      <div className="space-y-3">
        <h1 className="text-lg font-semibold">Trip Types</h1>
        {[
          { name: "Luxury", count: 11 },
          { name: "Premium", count: 10 },
          { name: "Standard", count: 10 },
        ].map((item, index) => (
          <div key={index}>
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                {item.name}
              </label>
              <span>{item.count}</span>
            </div>
            <hr className="mt-2" />
          </div>
        ))}
      </div>
    </div>

    {/* Right Cards Column */}
    <div className="col-span-1 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
      {[1].map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          <img
            src={bali1}
            alt="destination"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 space-y-2">
            <h2 className="text-lg font-semibold">Bali Beach</h2>
            <p className="text-sm text-gray-600">Place: Your Guide to Uluwatu, Bali</p>
            <p className="text-sm text-gray-600">Duration: 5 Days</p>
            <button className="mt-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-1 rounded">
              View More
            </button>
          </div>
        </div>
      ))}


      {[1].map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          <img
            src={maldives1}
            alt="destination"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 space-y-2">
            <h2 className="text-lg font-semibold">Maldives Beach</h2>
            <p className="text-sm text-gray-600">Overwater Bungalows in the Maldives</p>
            <p className="text-sm text-gray-600">Duration: 5 Days</p>
            <button className="mt-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-1 rounded">
              View More
            </button>
          </div>
        </div>
      ))}


      {[1].map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          <img
            src={paris}
            alt="destination"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 space-y-2">
            <h2 className="text-lg font-semibold">France</h2>
            <p className="text-sm text-gray-600">France Eiffel Tower</p>
            <p className="text-sm text-gray-600">Duration: 7 Days</p>
            <button className="mt-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-1 rounded">
              View More
            </button>
          </div>
        </div>
      ))}


      {[1].map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          <img
            src={london1}
            alt="destination"
            className="w-full h-64 object-cover"
          />
          <div className="p-4 space-y-2">
            <h2 className="text-lg font-semibold">London</h2>
            <p className="text-sm text-gray-600">Place: London city skyline with Tower Bridge</p>
            <p className="text-sm text-gray-600">Duration: 5 Days</p>
            <button className="mt-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-1 rounded">
              View More
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>









{/* Gallery Section */}
<div className='mt-20'>
   <Splide
    
  options={{
    type: 'loop',
    gap: '1rem',
    perPage: 5,
    autoScroll: {
      speed: 1.5,          
      pauseOnHover: false,
      pauseOnFocus: false,
    },
    breakpoints: {
      340: { perPage: 1 },
      540: { perPage: 2 },
      768: { perPage: 3 },
      1180: { perPage: 4 },
    },
    arrows: false,
    pagination: false,
  }}
  extensions={{ AutoScroll }} // ✅ pass the extension here
  className=''
>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={galleryimg} alt='galleryimg' className='size-64 rounded-2xl shadow-3xl' />
    </div>
  </SplideSlide>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={galleryimg1} alt='galleryimg1' className='size-64 rounded-2xl shadow-3xl' />
    </div>
  </SplideSlide>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={galleryimg2} alt='galleryimg2' className='size-64 rounded-2xl shadow-3xl' />
    </div>
  </SplideSlide>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={galleryimg3} alt='galleryimg3' className='size-64 rounded-2xl shadow-3xl' />
    </div>
  </SplideSlide>
</Splide>
  </div>


{/* footer section */}
<div className='mt-20 bg-purple-100 rounded-2xl'>
    <div className='container mx-auto'>


            <div>
                <h1 className='text-2xl font-bold'>Quick Links:</h1>
            </div>

 <div className='grid grid-col  lg:grid-cols-3 mt-5'>
            <div className='space-y-4'>
  <p><li className='flex items-center gap-2'>
    <BiSolidBadgeCheck className='size-5' />
        Branding</li></p>
      <p><li li className='flex items-center gap-2'>
      <BiSolidBadgeCheck className='size-5' />
       Recent Work</li></p>
        <p><li li className='flex items-center gap-2'>
         <BiSolidBadgeCheck className='size-5' />
          Our History</li></p>
          </div>

                       
      <div className='space-y-4'>
  <p><li li className='flex items-center gap-2'>
    <BiSolidBadgeCheck className='size-5' />
     Product Gallery</li></p>
    <p><li li className='flex items-center gap-2'>
   <BiSolidBadgeCheck className='size-5' />
   Web & Interactive</li></p>
   <p><li li className='flex items-center gap-2'>
    <BiSolidBadgeCheck className='size-5' />
     Help & Support</li></p>
    </div>
                       
      <div className='space-y-4'>
      <p><li li className='flex items-center gap-2'>
      <BiSolidBadgeCheck className='size-5' />
      About Us</li></p>
     <p><li li className='flex items-center gap-2'>
       <BiSolidBadgeCheck className='size-5' />
   Branded Merchandise</li></p>
   <p><li li className='flex items-center gap-2'>
    <BiSolidBadgeCheck className='size-5' />
     Your Awards</li></p>
      </div>
</div>
 </div>
       </div>


        
       
        
       














            
          
    </div>
  )
}

export default Tour
