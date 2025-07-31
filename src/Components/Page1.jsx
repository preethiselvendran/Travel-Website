import React from 'react';
import maldives from '../assets/maldives.jpg';
import nepal from '../assets/nepal.jpg';
import island from '../assets/island.jpg';
import bali1 from '../assets/bali1.jpg';
import { FaLocationDot, FaMobileScreenButton, FaSquareInstagram, FaTwitter  } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { RiContactsBook3Fill } from "react-icons/ri";
import { TbPlaneInflight } from "react-icons/tb";
import travelimg3 from '../assets/travelimg3.png';
import background from '..//assets/background.png';
import { IoArrowForwardCircle, IoStar } from "react-icons/io5";
import travelimg7 from '..//assets/travelimg7.png';
import { FaQuoteLeft } from "react-icons/fa6";
import customerimg from '../assets/customer img.jpg';
import bannerimg from '../assets/banner img.jpg';
import blogimg from '../assets/blogimg.jpg';
import blogimg1 from '../assets/blog1img.jpg';
import blogimg2 from '../assets/blog2img.jpg';

const Page1 = () => {
    const items = [
  {image: island, title: "Island"},
  {image: maldives, title: "Maldives"},
  {image: bali1, title: "Bali"},
  {image: nepal, title: "Nepal"}
];

  return (
   <div className='mt-40'>
    <div className='container mx-auto' >

      {/* Heading */}
      <div className='text-center space-y-4'>
        <h3 className='text-lg font-semibold text-amber-400'>Travel Destination</h3>
        <h1 className='text-2xl lg:text-3xl font-bold'>Discover the Touch of Nature</h1>
        <p className='text-base'>Our clients save about our exceptional and seamless experiencs <br/>
           that exceeded their expectations.
        </p>
      </div>


      {/*destination cards */}

     <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  {items.map((item, index) => (
    <div
      key={index}
      className='relative group overflow-hidden'
    >
      <img
        src={item.image}
        alt={item.title}
        className='w-full h-60 rounded-xl shadow-2xl object-cover group-hover:brightness-50 duration-300' data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000"
      />
      <div className=''>
        <h1 className='flex gap-2 text-lg font-bold items-center mt-5 '>
          <FaLocationDot className='text-amber-400 size-5 ml-20' />
          {item.title}
        </h1>
        <p className='absolute text-md font-normal inset-0 flex flex-col items-center justify-center
        opacity-0 group-hover:opacity-100 text-white text-center duration-300'>
          Beautiful tropical beach sea with umbrella chair around swimming pool.
        </p>
      </div>
    </div>
  ))}
</div>
</div>

{/* working steps */}
     
 <div className='mt-20 bg-purple-50'>
  <div className='container mx-auto'>

    {/* Title */}
    <div className='mb-10'>
      <p className='text-purple-600 font-semibold text-lg'>Working Steps</p>
      <h1 className='text-3xl font-bold mt-2'>Book Your Next Trip <br /> in 3 Steps</h1>
   

    {/* Flex container: Left Steps + Right Image */}
    <div className='flex   gap-8'>

      {/* Left - Steps */}
      <div className='flex  gap-5 items-center flex-col mt-5 lg:flex-row'>
        <div className='border border-purple-100 px-5 py-3 shadow-xl rounded-xl space-y-3 hover:transition-transform 
        duration-300 hover:scale-105 hover:bg-amber-300' data-aos="flip-up">
          <RiContactsBook3Fill className='text-purple-600 size-6' />
          <h1 className='mt-2 font-semibold text-lg'>Choose Destination</h1>
          <p className='text-sm text-gray-600'>
            Lobortis luctus neque duis lacinia volutp suspendisse pulvinas pen atibus nalesu ada placeral..
          </p>
        </div>

        <div className='border border-purple-100 px-5 py-3 shadow-xl rounded-xl space-y-3 hover:transition-transform duration-300 
        hover:scale-105 hover:bg-amber-300 ' data-aos="flip-up">
          <FaMobileScreenButton className='text-purple-600 size-6' />
          <h1 className='mt-2 font-semibold text-lg'>Make Payment</h1>
          <p className='text-sm text-gray-600'>
            Lobortis luctus neque duis lacinia volutp suspendisse pulvinas pen atibus nalesu ada placeral..
          </p>
        </div>

        <div className='border border-purple-100 px-5 py-3 shadow-xl rounded-xl space-y-3 hover:transition-transform duration-300 
        hover:scale-105 hover:bg-amber-300' data-aos="flip-up">
          <TbPlaneInflight className='text-purple-600 size-6' />
          <h1 className='mt-2 font-semibold text-lg'>Reach Airport On Date</h1>
          <p className='text-sm text-gray-600'>
            Lobortis luctus neque duis lacinia volutp suspendisse pulvinas pen atibus nalesu ada placeral..
          </p>
        </div>
      </div>

      {/* Right - Image */}
      <div className='w-1/2 hidden xl:flex'>
        <img src={travelimg3} alt='Travel Steps' className='' />
      </div>
 </div>
    </div>
  </div>
</div>

         {/*destimonials */}
<div className='mt-20'>
  <div className='relative'>
    <img
      src={background}
      alt='background'
      className='object-cover w-full h-full rounded-3xl'
    />

    <div className='absolute inset-0 flex flex-col justify-center px-5 md:px-20 space-y-3 container mx-auto'>
      <h1 className='text-base md:text-xl font-semibold'>35% Offer</h1>
      <h3 className='text-2xl md:text-4xl font-bold'>Get Special Offer</h3>
      <p className='text-sm md:text-lg'>
        Get special discounts on your next trip <br />
        Limited-time offers for top destinations!
      </p>

      <button className='w-fit border border-stone-200 px-6 py-2 rounded-md bg-amber-400 flex items-center 
      gap-2 transition-transform duration-300 hover:scale-105 hover:bg-black hover:text-white'>
        Learn More
        <IoArrowForwardCircle className='size-6' />
      </button>
    </div>
  </div>
</div>


   {/* Testimonials */}
<div className='mt-20'>
  <div className='container mx-auto'>

    {/* Section Title */}
    <div className='text-center space-y-3 mb-10'>
      <p className='text-lg font-semibold text-amber-400'>Testimonials</p>
      <h1 className='sm:text-2xl lg:text-3xl font-bold'>What Our Client's Say</h1>
      <p className='text-base font-normal text-gray-600'>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloremque pariatur<br />
        odio quo, voluptatem facere beatae rerum molestias natus? Neque, sequi?
      </p>
    </div>

    {/* Left-Right Content */}
    <div className='flex flex-col lg:flex-row items-center gap-10'>

      {/* Left - Image */}
      <div className='w-full lg:w-1/2 flex justify-center'>
        <img src={travelimg7} alt='Client' className='w-72' data-aos="fade-right" />
      </div>

      {/* Right - Text or Card */}
      <div className='w-full lg:w-1/2 space-y-4 text-left'>
        <FaQuoteLeft className='size-9 text-purple-700' />
        <p className='text-gray-700 text-base'  data-aos="fade-left">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates ad esse,
          animi exercitationem earum officia omnis pariatur natus corrupti porro perferendis
          excepturi accusamus magnam ut!
        </p>

        <p className='flex gap-1 text-amber-400'  data-aos="fade-left">
          <IoStar />
          <IoStar />
          <IoStar />
          <IoStar />
          <IoStar />
        </p>

        <div className='flex gap-3 items-center'>
          <img src={customerimg} alt='' className='size-10 rounded-full object-cover' />
          <div className='text-sm'  data-aos="fade-left">
            <h1 className='font-semibold'>Ashwin</h1>
            <p className='text-gray-500'>(Web Developer)</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</div>

   {/*Banner */}
   <div className='mt-20'>
  <div className='relative text-white rounded-2xl overflow-hidden'>
    
    {/* Background Image */}
    <img 
      src={bannerimg} 
      alt='banner' 
      className='w-full h-72 object-cover bg-no-repeat shadow-2xl' 
    />

    {/* Content on top of image */}
    <div className='absolute inset-0 flex items-center'>
      <div className='container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 space-y-4'>

        <p className='text-5xl font-Carattere max-w-3xl'>
          FrostQuest is World Leading Online Tour Booking Platform.
        </p>

        <button className='flex items-center gap-2 border border-white px-5 py-2 rounded-lg bg-transparent text-white hover:text-black hover:bg-white transition-all duration-300'>
          Learn More
          <IoArrowForwardCircle className='text-xl' />
        </button>

      </div>
    </div>
    </div>
</div>

{/* Blog */}
<div className='mt-20 justify-center'>
  <div className='container mx-auto space-y-8'>

    {/* Heading */}
    <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4'>
      {/* Left - Heading */}
      <div className='space-y-2'>
        <p className='text-lg font-semibold text-amber-400'>Blog & News</p>
        <h1 className='text-2xl lg:text-3xl font-bold'>
          Get More Update <br className='hidden lg:block' />
          News & Blogs
        </h1>
      </div>

      {/* Right - Description */}
      <div className='max-w-xl'>
        <p className='text-md text-gray-700'>
          Stay informed and inspired by subscribing to our newsletter for the latest news and
          insightful blog posts — your gateway to a world of updates.
        </p>
      </div>
    </div>

    {/* Blog Images */}
    <div className='flex flex-col lg:flex-row gap-10 justify-center'>
      
      {/* Blog 1 */}
      <div className='relative w-80'>
        <img src={blogimg} alt='blog1' className='w-80 h-80 rounded-2xl shadow-2xl object-cover hover:scale-105 duration-500' />
        <div className='absolute bottom-5 bg-white bg-opacity-80 px-8 py-2 rounded-2xl hover:scale-105 transition-transform 
        duration-300  hover:bg-amber-300'>
          <p className='font-semibold text-gray-800'>
            Island Hopping and Weather Trips <br />
            <span className='text-sm font-normal text-gray-600'>
              Ema Mark, April 25, 2025
            </span>
          </p>
        </div>
      </div>

      <div className='relative w-80'>
        <img src={blogimg1} alt='blog1' className='w-80 h-80 rounded-2xl shadow-2xl object-cover hover:scale-105 duration-500' />
        <div className='absolute bottom-5 bg-white bg-opacity-80 px-8 py-2 rounded-2xl hover:scale-105 transition-transform 
        duration-300  hover:bg-amber-300'>
          <p className='font-semibold text-gray-800'>
            Crystal Waters and Overwater Bliss <br />
            <span className='text-sm font-normal text-gray-600'>
              Ema Mark, April 25, 2025
            </span>
          </p>
        </div>
      </div>


      {/* Blog 3 */}
      <div className='relative w-80'>
        <img src={blogimg2} alt='blog1' className='w-80 h-80 rounded-2xl shadow-2xl object-cover hover:scale-105 duration-500' />
        <div className='absolute bottom-5 bg-white bg-opacity-80 px-8 py-2 rounded-2xl hover:scale-105 transition-transform 
        duration-300  hover:bg-amber-300 '>
          <p className='font-semibold text-gray-800'>
           Culture, Cliffs, and Coastal Magic <br />
            <span className='text-sm font-normal text-gray-600'>
              Ema Mark, April 25, 2025
            </span>
          </p>
        </div>
      </div>

    </div>

  </div>
</div>

<hr/>

  {/* Footer */}
  <div className='mt-20 bg-purple-200 rounded-2xl'>
    <div className='container mx-auto grid grid-cols-1 lg:grid-cols-2 items-center justify-center gap-20'>

      <div className='w-full lg-1/2 space-y-5'>
        <h1 className='text-3xl font-bold'>Subscribe for Latest Update <br/> About Travelling.</h1>
        <h2 className='text-2xl font-Tektur'>Tourvisit</h2>
        <p>Go on a journey of unparalleled adventure with our travel agency,
          where every detail is curated to perfection — explore the world and create cherished memories.</p>

         <div className='flex gap-5'>
           <FaSquareInstagram className='size-6 transition duration-300 hover:-translate-y-5 hover:text-amber-400' />
           <FaTwitter         className='size-6 transition duration-300 hover:-translate-y-5 hover:text-amber-400' />
           <IoLogoWhatsapp    className='size-6 transition duration-300 hover:-translate-y-5 hover:text-amber-400' />
           <FaFacebook        className='size-6 transition duration-300 hover:-translate-y-5 hover:text-amber-400' />
         </div>

      </div>
      <div className='w-full lg-1/2 flex flex-col space-y-5'>
              <input type='email' placeholder='Enter Your Email' className='border border-stone-400 px-11 py-2 items-center 
              rounded-lg outline-none'   />
             <div>
               <button className='flex items-center gap-2 border border-stone-200 px-5 py-2 rounded-md bg-amber-400 text-black
                hover:bg-white hover:text-black hover:scale-105'>
                Learn More
                <IoArrowForwardCircle  className='size-5'/>
              </button>

              {/* Link groups */}
      <div className='flex gap-10 text-gray-800 mt-5 flex-col md:flex-row'>
        <ul className='space-y-1 min-w-[100px]'>
          <li className='hover:text-gray-600d'><a href=''>About</a></li>
          <li className='hover:text-gray-600d'><a href=''>Services</a></li>
          <li className='hover:text-gray-600d'><a href=''>Login</a></li>
          <li className='hover:text-gray-600d'><a href=''>Flights</a></li>
        </ul>
        <ul className='space-y-1 min-w-[100px]'>
          <li className='hover:text-gray-600d'><a href=''>Booking</a></li>
          <li className='hover:text-gray-600d'><a href=''>FAQ</a></li>
          <li className='hover:text-gray-600d'><a href=''>Hotels</a></li>
          <li className='hover:text-gray-600d'><a href=''>Teams</a></li>
        </ul>
        <ul className='space-y-1 min-w-[100px]'>
          <li className='hover:text-gray-600d'><a href=''>Terms of Use</a></li>
          <li className='hover:text-gray-600d'><a href=''>Sitemap</a></li>
          <li className='hover:text-gray-600d'><a href=''>Contact</a></li>
        </ul>
      </div>
             </div>

      </div>
    
    </div>
  </div>


</div>
  )
}

export default Page1
