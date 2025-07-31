import React from 'react'

import { BiSolidBadgeCheck } from "react-icons/bi";

import { MdLocationOn } from "react-icons/md";

import { IoMdMailUnread } from "react-icons/io";

import { RiInstagramFill } from "react-icons/ri";

import { FaSquarePinterest } from "react-icons/fa6";

import { FaLinkedinIn, FaFacebook } from "react-icons/fa";

import { FiPhoneCall } from "react-icons/fi";

import banner5 from '../assets/banner5.jpg';

import backimg1 from '../assets/backimg1.jpg';

import galleryimg from '../assets/galleryimg.jpg';
import galleryimg1 from '../assets/galleryimg1.jpg';
import galleryimg2 from '../assets/galleryimg2.jpg';
import galleryimg3 from '../assets/galleryimg3.jpg';

import { Splide, SplideSlide } from '@splidejs/react-splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'; 
import '@splidejs/react-splide/css'; 


const Contact = () => {
  return (
   <div id='Contact' className=''>
  {/* Banner Section */}
  <div className='relative'>
    <img src={banner5} alt='' className='w-full h-[600px] md:h-[500px] object-cover' />

    {/* Centered Overlay Content */}
    <div className='absolute inset-0 flex items-center justify-center px-4'>
      <div className='text-white text-center max-w-3xl space-y-4'>
        <h1 className='text-3xl md:text-5xl font-bold'>Contact</h1>
        <p className='text-lg md:text-xl'>
          Got questions or ready to plan your next adventure?  
          We’re here to help you every step of the journey.  
          Reach out — your dream destination awaits.
        </p>
        <button className='bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg shadow-md'>
          Explore More
        </button>
      </div>
    </div>
  </div>

  {/* Contact Details + Form */}
  <div className='mt-20'>
    <div className='container mx-auto'>
      <h1 className='text-2xl lg:text-3xl font-bold mb-10'>
        Get in Touch With Our <br /> Lovely Team.
      </h1>

      <div className='grid lg:grid-cols-2 gap-10'>
        {/* Left: Contact Info */}
        <div className='space-y-6'>
          {/* Address */}
          <div className='flex items-start gap-5'>
            <MdLocationOn className='size-6 mt-1 text-purple-800' />
            <div>
              <h5 className='font-bold text-lg'>Office Address</h5>
              <p>Travel Agency Network 20</p>
              <p>Eastbourne Terrace, London W2 6LG</p>
            </div>
          </div>

          {/* Phone */}
          <div className='flex items-start gap-5'>
            <FiPhoneCall className='size-6 mt-1 text-purple-800' />
            <div>
              <h5 className='font-bold text-lg'>Phone Number</h5>
              <p>(488) 8542-389-8420</p>
              <p>(488) 8542-389-8421</p>
            </div>
          </div>

          {/* Email */}
          <div className='flex items-start gap-5'>
            <IoMdMailUnread className='size-6 mt-1 text-purple-800' />
            <div>
              <h5 className='font-bold text-lg'>Email</h5>
              <p>support@travelagency.com</p>
              <p>hello@travelagency.com</p>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className='space-y-4'>
          <form className='space-y-4'>
            <input
              type='text'
              placeholder='Full Name'
              className='w-full border border-stone-200 rounded-md px-4 py-2 outline-none'
            />
            <input
              type='email'
              placeholder='Email'
              className='w-full border border-stone-200 rounded-md px-4 py-2 outline-none'
            />
            <input
              type='number'
              placeholder='Phone Number'
              className='w-full border border-stone-200 rounded-md px-4 py-2 outline-none'
            />
            <input
              type='text'
              placeholder='Subject'
              className='w-full border border-stone-200 rounded-md px-4 py-2 outline-none'
            />
            <textarea
              placeholder='Your Message'
              className='w-full border border-stone-200 rounded-md px-4 py-2 outline-none h-32 resize-none'
            ></textarea>
            <button
              type='submit'
              className='bg-purple-800 text-white px-6 py-2 rounded-md hover:bg-purple-900 transition'
            >
              Send Message Now
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>


{/* social Media */}
 <div className='mt-10'>
  <div className='container mx-auto'>
       <div className='flex gap-5 lg:gap-10 cursor-pointer'>
        
        <FaFacebook        className='size-6 hover:-translate-y-2 transition-transform duration-300 hover:text-amber-400' />
        <RiInstagramFill   className='size-6 hover:-translate-y-2 transition-transform duration-300 hover:text-amber-400' />
        <FaLinkedinIn      className='size-6 hover:-translate-y-2 transition-transform duration-300 hover:text-amber-400' />
        <FaSquarePinterest className='size-6 hover:-translate-y-2 transition-transform duration-300 hover:text-amber-400' />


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







   {/* mapping */}

<div className='w-full h-[400px] mt-10 rounded-lg overflow-hidden shadow-lg mt-20'>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19804.72834537999!2d-0.18000662409572574!3d51.51752137963385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ac4d983e729%3A0xe1406e26f56ccf14!2sEastbourne%20Terrace%2C%20London%20W2%206LG%2C%20UK!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Google Map"
    className='shadow-2xl rounded-3xl'
  ></iframe>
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

export default Contact
