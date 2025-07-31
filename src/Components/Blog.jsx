import React from 'react'

import { GoArrowUpRight } from "react-icons/go";
import { MdOutlineSearch } from "react-icons/md";
import { FaStarOfLife } from "react-icons/fa";
import { FaCalendarDays } from "react-icons/fa6";

import banner1 from '../assets/banner1.jpg';

import reviewimg from '../assets/reviewimg.jpg';
import review1 from '../assets/review1.jpg';
import review2 from '../assets/review2.jpg';
import review3 from '../assets/review3.jpg';

import island1 from '../assets/island1.jpg';

import blogimg from '../assets/blogimg.jpg';

import mappingimg from '../assets/mapping img.jpg';

import italy1 from '../assets/italy1.jpg';

import { BiSolidBadgeCheck } from "react-icons/bi";

const Blog = () => {
  return (
    <div id='Blog' className=''>
     <div className='relative'>
       <img src={banner1} alt='' className='w-full h-[600px] md:h-[500px] object-cover' />
     
       {/* Centered Overlay Content */}
       <div className='absolute inset-0 flex items-center justify-center px-4'>
         <div className='text-white text-center max-w-3xl space-y-4 '>
           <h1 className='text-3xl md:text-5xl font-bold'>Blog</h1>
           <p className='text-lg md:text-xl'>
             Travel isn’t just sightseeing — it’s soul-searching.
             Dive into undiscovered places where every alley whispers history and every sunset writes poetry.
           </p>
           <button className='bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg shadow-md'>
             Explore More
           </button>
         </div>
       </div>
     </div>
     


    { /* Review section */}
    {/* Review & Sidebar Section */}
<div className='mt-16'>
  <div className='container mx-auto'>

    {/* Two Column Layout */}
    <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>

      {/* Left Side: Reviews (Take 2 columns) */}
      {/* Left Side: Reviews (Take 2 columns) */}
<div className='lg:col-span-2 space-y-10'>
  {/* Review Card 1 */}
  <div className='space-y-5 border border-stone-100 shadow-2xl px-5 rounded-xl'>
    <img src={island1} alt='review image' className='w-full h-[300px] object-cover rounded-xl shadow-2xl' />
    <div className='space-y-2'>
      <img src={reviewimg} alt='review image' className='size-12 rounded-full' />
      <h1 className='text-lg font-bold'>Island Hopping And Weather Tips</h1>
      <p className='text-sm text-gray-600'>
        Make the most of your island adventure with expert advice on the best times to travel.  
        Learn how to navigate unpredictable tropical weather with ease.  
        Stay prepared, stay dry, and soak in every sun-kissed moment.
      </p>
      <button className='flex items-center gap-2'>
        EXPLORE MORE <GoArrowUpRight className='border border-stone-200 rounded-full size-6 bg-purple-700 text-white'/>
      </button>
    </div>
  </div>

  {/* Review Card 2 */}
  <div className='space-y-5 border border-stone-100 shadow-2xl px-5 rounded-xl'>
    <img src={italy1} alt='review image' className='w-full h-[300px] object-cover rounded-xl shadow-2xl' />
    <div className='space-y-2'>
      <img src={review1} alt='review image' className='size-12 rounded-full' />
      <h1 className='text-lg font-bold'>Beach Days, Long Hikes, And</h1>
      <p className='text-sm text-gray-600'>
        From golden sands to misty mountain trails, every step tells a story.  
        Discover the perfect balance between calm coastlines and thrilling adventures.  
        Pack light, breathe deep, and let the journey surprise you.
      </p>
      <button className='flex items-center gap-2'>
        EXPLORE MORE <GoArrowUpRight className='border border-stone-200 rounded-full size-6 bg-purple-700 text-white'/>
      </button>
    </div>
  </div>

  {/* Review Card 3 */}
  <div className='space-y-5 border border-stone-100 shadow-2xl px-5 rounded-xl'>
    <img src={blogimg} alt='review image' className='w-full h-[300px] object-cover rounded-xl shadow-2xl' />
    <div className='space-y-2'>
      <img src={review2} alt='review image' className='size-12 rounded-full' />
      <h1 className='text-lg font-bold'>Experience the World With Our Travel Company</h1>
      <p className='text-sm text-gray-600'>
        Explore breathtaking destinations with personalized travel plans made just for you.  
        From serene getaways to action-packed adventures, we’ve got every journey covered.  
        Trust us to turn your travel dreams into unforgettable memories.
      </p>
      <button className='flex items-center gap-2'>
        EXPLORE MORE <GoArrowUpRight className='border border-stone-200 rounded-full size-6 bg-purple-700 text-white'/>
      </button>
    </div>
  </div>

  {/* Review Card 4 */}
  <div className='space-y-5 border border-stone-100 shadow-2xl px-5 rounded-xl'>
    <img src={mappingimg} alt='review image' className='w-full h-[300px] object-cover rounded-xl shadow-2xl' />
    <div className='space-y-2'>
      <img src={review3} alt='review image' className='size-12 rounded-full' />
      <h1 className='text-lg font-bold'>Assertively Iterate Resource Maximizing</h1>
      <p className='text-sm text-gray-600'>
        Optimize your travel resources with strategic planning and data-driven decisions.  
        Learn how to align exploration with efficiency for greater impact.  
        Our expert insights help you travel smarter, not harder.
      </p>
      <button className='flex items-center gap-2'>
        EXPLORE MORE <GoArrowUpRight className='border border-stone-200 rounded-full size-6 bg-purple-700 text-white'/>
      </button>
    </div>
  </div>



       
      </div>

      {/* Right Side: Sidebar (Categories + Recent Posts) */}
      <div className='space-y-8'>

        {/* Search Input */}
        <div className='flex items-center'>
          <button className='items-center border border-stone-200 rounded-md py-1 hidden lg:flex'>
            <input type='text' placeholder='Search' className='outline-none text-center bg-none'/>
            <MdOutlineSearch className='bg-purple-800 text-white px-1 py-1 rounded-full size-6 items-center'/>
          </button>
        </div>

        {/* Categories */}
        <div className='space-y-3 bg-gray-100 rounded-xl p-4'>
          <h1 className='text-lg font-semibold'>Categories</h1>
          {[
            { name: "Advanture", count: 2 },
            { name: "City Tours", count: 2 },
            { name: "Cruises Tours", count: 1 },
            { name: "Sea Tour", count: 2 },
          ].map((item, index) => (
            <div key={index}>
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2">
                  <FaStarOfLife className='text-purple-800 size-5' />
                  {item.name}
                </label>
                <span>{item.count}</span>
              </div>
              <hr className="mt-2" />
            </div>
          ))}
        </div>

        {/* Recent Posts */}
        <div className='space-y-5'>
          <h1 className='text-xl font-bold'>Recent Posts</h1>
          {[island1, italy1, mappingimg, blogimg].map((img, i) => (
            <div key={i} className='flex gap-5 items-center'>
              <img src={img} alt='' className='size-20 object-cover rounded-xl' />
              <div>
                <h1 className='flex gap-2 items-center text-purple-600'>
                  <FaCalendarDays className='text-purple-600'/> May 11, 2024
                </h1>
                <p className='text-md font-bold'>Island Hopping And Weather Trips</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  </div>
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

export default Blog
