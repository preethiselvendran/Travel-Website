import React from 'react';
import { BiSolidBadgeCheck } from "react-icons/bi";
import { FaCalendarDays } from "react-icons/fa6";
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';
import bali from '../assets/bali.jpg';
import italy from '../assets/italy.jpg';
import london from '../assets/london.jpg';
import newyork from '../assets/new york.jpg';
import sydney from '../assets/sydney.jpg';
import pairs from '../assets/pairs.jpg';
import { HiCheckBadge } from "react-icons/hi2";
import travelimg1 from '../assets/travel img1.jpg';
import {MdOutlineArrowCircleRight } from "react-icons/md";
import customerimg from '../assets/customer img.jpg';
import customerimg1 from '../assets/customer img1.jpg';
import customerimg3 from '../assets/customer img3.jpg';
import customerimg4 from '../assets/customer img4.jpg';
import travelimg5 from '../assets/travel img5.png';



const Page = () => {
  return (
   <div className='mt-40'>
      <div className='container mx-auto text-center space-y-3'>
        <p className='text-lg font-medium text-amber-500'>Travel Destination</p>
        <h1 className='text-3xl font-semibold'>Top Destination</h1>
        <p>
          Explore our top Destinations voted by more than <br />
          100,000+ customers around the world.
        </p>
      </div>

      <div className='container mx-auto mt-10 '>
        <Splide
          options={{
            type: 'loop',
            drag: 'free',
            focus: 'center',
            gap: '2rem',
            perPage: 4,
            arrows: false,
            pagination: false,
            autoScroll: {
              speed: 1,
            },
            breakpoints: {
              1180: { perPage: 3 },
              768: { perPage: 2 },
              540: { perPage: 1 },
            },
          }}
          extensions={{ AutoScroll }}
        >
          {/* Example slides */}
          
          <SplideSlide>
            <div className='relative w-full '>
                <img src={italy}  alt='italy'   className='size-72 rounded-2xl shadow-xl '  />
                <span className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 text-sm rounded-md shadow-md">
                        $10000
                     </span>
                <div className='absolute top-0 left-0 right-0 text-white'>
                     
                    <h1 className='text-white text-xl font-bold p-4 '>Italy</h1>
                    <p>Explore Rome’s ancient ruins, Venice’s canals, and Florence’s art.</p>
                    <h3 className='flex gap-2 items-center'>
                        <FaCalendarDays  className='size-5 '/>
                        7days</h3>
                </div>
                </div>
           
          </SplideSlide>

            
          <SplideSlide>
            <div className='relative w-full'>
                <img src={london}  alt='london'   className='size-72 rounded-2xl shadow-xl'  />
                 <span className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 text-sm rounded-md shadow-md">
                   $10000
                </span>
                <div className='absolute top-0 left-0 right-0 text-white'>
                    <h1 className='text-white text-xl font-bold p-4'>London</h1>
                    <p>Discover iconic landmarks like Big Ben, the London Eye, and Buckingham Palace.</p>
                  <h3 className='flex gap-2 items-center'>
                         <FaCalendarDays  className='size-5 '/>
                        7days</h3>
                </div>
                </div>
           
          </SplideSlide>


         <SplideSlide>
            <div className='relative w-full'>
                <img src={bali}  alt='bali'   className='size-72 rounded-2xl shadow-xl'  />
                 <span className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 text-sm rounded-md shadow-md">
                  $10000
                  </span>
                <div className='absolute top-0 left-0 right-0 text-white'>
                    <h1 className='text-white text-xl font-bold p-4'>Bali</h1>
                    <p>Unwind on tropical beaches, visit ancient temples, and explore lush green rice fields in paradise.</p>
                  <h3 className='flex gap-2 items-center'>
                         <FaCalendarDays  className='size-5 '/>
                        7days</h3>
                </div>
                </div>
           
          </SplideSlide>



         <SplideSlide>
            <div className='relative w-full'>
                <img src={sydney}  alt='sydney'   className='size-72 rounded-2xl shadow-xl'  />
                 <span className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 text-sm rounded-md shadow-md">
                  $10000
                  </span>
                <div className='absolute top-0 left-0 right-0 text-white'>
                    <h1 className='text-white text-xl font-bold p-4'>Sydney</h1>
                    <p>Discover the Sydney Opera House, soak up the sun at Bondi Beach, and enjoy vibrant Australian city life.</p>
                 <h3 className='flex gap-2 items-center'>
                         <FaCalendarDays  className='size-5 '/>
                        7days</h3>
                </div>
                </div>
           
          </SplideSlide>



         <SplideSlide>
            <div className='relative w-full'>
                <img src={newyork}  alt='newyork'   className='size-72 rounded-2xl shadow-xl' />
                 <span className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 text-sm rounded-md shadow-md">
                  $10000
                  </span>
                <div className='absolute top-0 left-0 right-0 text-white'>
                    <h1 className='text-white text-xl font-bold p-4'>New York</h1>
                    <p>Explore the energy of Times Square, Central Park, and the Statue of Liberty in the city that never sleeps.</p>
                   <h3 className='flex gap-2 items-center'>
                     <FaCalendarDays  className='size-5 '/>
                        7days</h3>
                </div>
                </div>
           
          </SplideSlide>



         <SplideSlide>
            <div className='relative w-full'>
                <img src={pairs}  alt='pairs'   className='size-72 rounded-2xl shadow-xl '  />
                 <span className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 text-sm rounded-md shadow-md">
                  $10000
                  </span>
                <div className='absolute top-0 left-0 right-0 text-white'>
                    <h1 className='text-white text-xl font-bold p-4'>pairs</h1>
                    <p>Stroll through charming streets, visit the Eiffel Tower, and fall in love with the romance of the City of Lights.</p>
                    <h3>
                         <FaCalendarDays  className='size-5 '/>
                        7days</h3>
                </div>
                </div>
           
          </SplideSlide>

         
         
        </Splide>
      </div>



      {/* About Company */}

      <div className='mt-40 bg-pink-50'>
  <div className='container mx-auto flex flex-col xl:flex-row justify-between items-center gap-10'>
    
    {/* Left Content */}
    <div className='w-full lg:w-1/2 space-y-3'>
      <p className='text-lg font-bold'>About Our Company</p>
      <h1 className='text-3xl font-bold'>
        Experience the World <br />With Our Company
      </h1>
      <p>
        Embark on a transformative journey as our company invites you to <br />
        experience the world, creating unforgettable memories through <br />
        exceptional travel adventures.
      </p>

      <div className='flex flex-col xl:flex-row gap-10'>
        <img src={travelimg1} alt='' className='w-full lg:w-72 rounded-xl shadow-lg' />
        
        
        <div className='flex flex-col space-y-5'>
          <p className='flex items-center gap-2'>
            <HiCheckBadge className='size-6' /> Perfect Detaling
          </p>
          <p className='flex items-center gap-2'>
            <HiCheckBadge className='size-6' /> Completed Certification
          </p>
          <p className='flex items-center gap-2'>
            <HiCheckBadge className='size-6' /> Save your Budget
          </p>
          <p className='flex items-center gap-2'>
            <HiCheckBadge className='size-6' /> Free Consultations
          </p>
        </div>
      </div>
    </div>

    {/* Right Side Image */}
    <img src={travelimg5} alt='' className='w-full lg:w-[380px] mt-6 lg:mt-0' />
  </div>

  {/* Button + Avatars */}
  <div className='flex flex-col md:flex-row items-center mt-6 gap-4 container mx-auto'>
    <button className='flex gap-2 items-center px-7 py-2 bg-purple-600 text-white rounded-md hover:text-black hover:bg-amber-500 transition duration-300'>
      Learn More <MdOutlineArrowCircleRight className='size-5' />
    </button>

    <div className='flex'>
      <img src={customerimg}  alt='' className='size-12 rounded-full border-2 border-white z-20' />
      <img src={customerimg1} alt='' className='size-12 rounded-full border-2 border-white -ml-3 z-20' />
      <img src={customerimg3} alt='' className='size-12 rounded-full border-2 border-white -ml-3 z-20' />
      <img src={customerimg4} alt='' className='size-12 rounded-full border-2 border-white -ml-3 z-20' />
    </div>
    <p>
        52+ Happy Clients
    </p>
  </div>
</div>


 {/*destination*/}






























































    </div>
  )
}

export default Page
