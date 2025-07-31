import React from 'react';
import { BiSolidBadgeCheck } from "react-icons/bi";
import { MdPermContactCalendar } from "react-icons/md";
import { HiArrowRightCircle, HiCheckBadge } from "react-icons/hi2";
import { FaLocationArrow, FaStar } from "react-icons/fa";
import { PiStarFourFill } from "react-icons/pi";
import banner from '../assets/banner.jpg';
import rome from '../assets/rome.jpg';
import USA from '../assets/usa.jpg';
import france from '../assets/france.jpg';
import hotelicon from '../assets/hotelicon.png';
import priceicon from '../assets/priceicon.png';
import africa from '../assets/africa.jpg';
import asia from '../assets/asia.jpg';
import europe from '../assets/europe.jpg';
import island from '../assets/island.jpg';
import customerimg from  '../assets/customer img.jpg';
import customerimg1 from  '../assets/customer img1.jpg';
import customerimg3 from  '../assets/customer img3.jpg';
import customerimg4 from  '../assets/customer img4.jpg';
import hotelimg from '../assets/hotelimg.jpg';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'; 
import '@splidejs/react-splide/css';
import { EffectCards, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cards';
import brandimg from '../assets/brandimg.png';
import brandimg1 from '../assets/brandimg1.png';
import brandimg2 from '../assets/brandimg2.png';
import images from '../assets/images.jpg';
import images1 from '../assets/images1.jpg';
import galleryimg from '../assets/galleryimg.jpg';
import galleryimg1 from '../assets/galleryimg1.jpg';
import galleryimg2 from '../assets/galleryimg2.jpg';
import galleryimg3 from '../assets/galleryimg3.jpg';

const About = () => {
  return (
    <div id='About'>
      {/* Banner Section */}
      <div className='relative'>
        <img src={banner} alt='banner' className='w-full h-[500px] md:h-[500px] object-cover' />
        <div className='absolute top-0 left-5 md:left-24 mt-28 md:mt-40 text-white space-y-5'>
          <h1 className='text-3xl md:text-5xl font-bold'>About</h1>
          <p className='text-base md:text-lg max-w-xl'>
            We are passionate about creating unforgettable travel experiences.<br />
            Discover hidden gems and curated tours that inspire your next adventure.
          </p>
          <button className='flex gap-2 border border-stone-200 items-center px-6 md:px-8 py-2 rounded-xl transition duration-300 hover:scale-105'>
            Let's Go <HiArrowRightCircle className='size-5' />
          </button>
        </div>
      </div>

      {/* Destination Section */}
      <div className='mt-20 space-y-10'>
        <div className='text-center space-y-3'>
          <h1 className='text-2xl md:text-3xl flex gap-2 justify-center items-center'>
            <PiStarFourFill  className='text-amber-400'/> Get To Know Us
          </h1>
          <p className='text-2xl md:text-4xl font-bold'>Top Destinations</p>
        </div>

        <div className='container mx-auto flex flex-col sm:flex-col  lg:flex-row xl:flex-row gap-10 justify-center items-center'>
          {/* Rome */}
          <div className='w-72 sm:w-80'>
            <img src={rome} alt='rome' className='w-full h-64 sm:h-72 rounded-3xl shadow-2xl hover:scale-105 hover:duration-300 hover:brightness-50' />
            <div className='flex justify-between mt-2'>
              <h1 className='text-lg font-bold'>Rome, Italy</h1>
              <p>$0</p>
            </div>
            <p className='flex gap-2 items-center text-sm'>
              <FaLocationArrow className='size-3' /> 4 Days
            </p>
          </div>

          {/* USA */}
          <div className='w-72 sm:w-80'>
            <img src={USA} alt='usa' className='w-full h-64 sm:h-72 rounded-3xl shadow-2xl hover:scale-105 
            hover:duration-300 hover:brightness-50 ' />
            <div className='flex justify-between mt-2'>
              <h1 className='text-lg font-bold'>New York, USA</h1>
              <p>$0</p>
            </div>
            <p className='flex gap-2 items-center text-sm'>
              <FaLocationArrow className='size-3' /> 8 Days
            </p>
          </div>

          {/* France */}
          <div className='w-72 sm:w-80'>
            <img src={france} alt='france' className='w-full h-64 sm:h-72 rounded-3xl shadow-2xl hover:scale-105 
            hover:duration-300 hover:brightness-50' />
            <div className='flex justify-between mt-2'>
              <h1 className='text-lg font-bold'>Paris, France</h1>
              <p>$0</p>
            </div>
            <p className='flex gap-2 items-center text-sm'>
              <FaLocationArrow className='size-3' /> 7 Days
            </p>
          </div>
        </div>
      </div>

      {/* Travel experience */}
     <div className='mt-20'>
      <div className='container mx-auto'>
       <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>

      {/* Left: Text Content */}
      <div className='space-y-6'>
        {/* Heading */}
        <div className='space-y-3'>
          <p className='flex items-center gap-2 text-xl'>
            <PiStarFourFill className='size-5' />
            Get To Know Us
          </p>
          <p className='text-2xl lg:text-3xl font-bold'>
            Get the Best Travel <br /> Experience
          </p>
        </div>

        {/* Hotel Section */}
        <div className='flex gap-6 items-center'>
          <img src={hotelicon} alt='Hotel' className='size-10 mt-1' />
          <div className='space-y-2'>
            <h4 className='text-xl font-bold text-purple-500'>Best of Hotel</h4>
            <p>
              We don't just work with concrete and steel.<br />
              We are approachable with even our highest.
            </p>
          </div>
        </div>

        {/* Price Section */}
        <div className='flex gap-6 items-center'>
          <img src={priceicon} alt='Price' className='size-10 mt-1' />
          <div className='space-y-2'>
            <h4 className='text-xl font-bold text-purple-500'>Friendly Price</h4>
            <p>
              We don't just work with concrete and steel.<br />
              We are approachable with even our highest.
            </p>
          </div>
        </div>
         <div className='flex gap-5 items-center flex-col xl:flex-row'>
            <button className='flex gap-2 items-center border border-stone px-8 py-2 rounded-lg bg-amber-400 
            hover:bg-black hover:text-white transition duration-300 scale-105'>Find Out More
                <HiArrowRightCircle className='size-5'/>
            </button>
            <div className='flex'>
                <img src={customerimg} alt='' className='size-10 rounded-full ' />
                <img src={customerimg1} alt='' className='size-10 rounded-full -ml-3 z-10' />
                <img src={customerimg3} alt='' className='size-10 rounded-full -ml-3 z-10' />
                <img src={customerimg4} alt='' className='size-10 rounded-full -ml-3 z-10' />
            </div>
            <div className='text-center'>
                <h1>52+ Happy Customers.</h1>
            </div>
         </div>
      </div>

      {/* Right: Travel Places  */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* Card 1 */}
       <div className='relative w-full h-56 hover:scale-105 duration-300'>
    <img src={asia} alt='Asia' className='w-full h-full rounded-xl shadow-lg object-cover  ' />
      <p className='absolute inset-0 flex items-center justify-center text-white text-lg font-semibold bg-black/40 rounded-xl'>
       Asia
      </p>
      </div>
 
        {/* Card 2 */}
        <div className='relative w-full h-56 hover:scale-105 duration-300'>
  <img src={europe} alt='Asia' className='w-full h-full rounded-xl shadow-lg object-cover  ' />
  <p className='absolute inset-0 flex items-center justify-center text-white text-lg font-semibold bg-black/40 rounded-xl'>
    Europe
  </p>
</div>

        {/* Card 3 */}
        <div className='relative w-full h-56 hover:scale-105 duration-300'>
  <img src={africa} alt='Asia' className='w-full h-full rounded-xl shadow-lg object-cover   ' />
  <p className='absolute inset-0 flex items-center justify-center text-white text-lg font-semibold bg-black/40 rounded-xl'>
    Africa
  </p>
</div>

        {/* Card 4 */}
       <div className='relative w-full h-56 hover:scale-105 duration-300'>
  <img src={island} alt='Asia' className='w-full h-full rounded-xl shadow-lg object-cover   ' />
  <p className='absolute inset-0 flex items-center justify-center text-white text-lg font-semibold bg-black/40 rounded-xl'>
    Island
  </p>
</div>
</div>
</div>
  </div>
</div>

{/* travel places */}
  <div className='mt-20 justify-center bg-purple-200 rounded-2xl'>
  <div className='container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10'>

    {/* LEFT SIDE */}
    <div className='space-y-4'>
      <h4 className='flex gap-2 text-lg items-center mt-5'>
        <PiStarFourFill className='size-5' /> Get To Know Us
      </h4>
      <p className='text-2xl font-bold'>
        Travel Place for <br /> You & Your <br /> Family
      </p>
      <div className='flex'>
        <img src={customerimg} alt='' className='size-10 rounded-full' />
        <img src={customerimg1} alt='' className='size-10 rounded-full -ml-3 z-10' />
        <img src={customerimg3} alt='' className='size-10 rounded-full -ml-3 z-10' />
        <img src={customerimg4} alt='' className='size-10 rounded-full -ml-3 z-10' />
      </div>
      <p>500+ Happy Clients.</p>
    </div>

    {/* RIGHT SIDE */}
    <div className='grid grid-cols-1 xl:grid-cols-2 gap-5 items-center'>
      <div>
        <img src={hotelimg} alt='hotel' className='w-full max-w-sm rounded-tr-full rounded-tl-full rounded-br-full rounded-bl-full' />
      </div>
      <div className='space-y-3'>
        <h1 className='text-xl font-bold'>Waiting for adventures? Don’t miss them</h1>
        <p>
          We don't just work with concrete and steel.<br />
          We are approachable, with even our highest concrete and steel.<br />
          We work with people.
        </p>

        <div className='flex items-center gap-3 border border-stone-200 px-8 py-2 rounded-lg bg-slate-100 shadow-2xl'>
          <MdPermContactCalendar className='size-10 text-amber-400' />
          <p>We have more than 10 years of experience.</p>
        </div>

        <div className='flex flex-col space-y-5'>
          <p className='flex items-center gap-3'>
            <HiCheckBadge className='size-6 text-purple-600' /> Generation Technology
          </p>
          <p className='flex items-center gap-3'>
            <HiCheckBadge className='size-6 text-purple-600' /> Best Hospitality
          </p>
          <p className='flex items-center gap-3'>
            <HiCheckBadge className='size-6 text-purple-600' /> Audio Performance
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

     
 {/*Autoscroll */}
   <div className='mt-20 bg-amber-200 rounded-lg'>
  <div className='container mx-auto'>
    <div>
      <h2 className='text-center text-2xl font-bold mb-8'>
        Trusted By Local Businesses
      </h2>
    </div>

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
  className='w-full'
>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={brandimg} alt='Brand 1' className='size-full' />
    </div>
  </SplideSlide>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={brandimg1} alt='Brand 2' className='size-24' />
    </div>
  </SplideSlide>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={brandimg2} alt='Brand 3' className='size-24' />
    </div>
  </SplideSlide>
  <SplideSlide>
    <div className='flex justify-center'>
      <img src={brandimg2} alt='Brand 4' className='size-24' />
    </div>
  </SplideSlide>
</Splide>
  </div>
</div>

  
 <div className='mt-20'>
      <div className='container mx-auto grid grid-cols-1 xl:grid-cols-2 items-center'>
        <div className='space-y-6'>

          {/* Section Heading */}
          <div className='flex items-center gap-2 text-lg font-medium'>
            <PiStarFourFill className='size-5 text-yellow-500' />
            Get To Know Us
          </div>

          <h3 className='text-2xl font-bold'>What People Say About Us</h3>

          <p className='text-gray-600 max-w-xl'>
            We don't just work with concrete and steel. We are approachable, even at our highest level. We work with people and build relationships.
          </p>

          <button className='bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-2 rounded-lg shadow'>
            Find Out More
          </button>
        </div>

        {/* Swiper Section */}
        <div className='mt-12'>
          <Swiper
            effect={'cards'}
            grabCursor={true}
            loop={true}
            autoplay={true}
            modules={[EffectCards]}
          
            className='w-full max-w-md mx-auto'
          >

            {[{
              img: customerimg1,
              name: 'victoria',
            }, {
              img: customerimg,
              name: 'Anish',
            }, {
              img: customerimg3,
              name: 'Farzana',
            }, {
              img: customerimg4,
              name: 'Alif',
            }, {
              img: customerimg,
              name: 'Ashwin',
            }].map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className='bg-white p-6 rounded-xl shadow-md text-center space-y-4'>
                  <img src={item.img} alt='customer' className='w-16 h-16 mx-auto rounded-full object-cover' />
                  <p className='text-gray-600 text-sm'>
                    We don't just work with concrete and steel. We are approachable, even at our highest level. We work with people.
                  </p>
                  <div className='space-y-1'>
                    <h3 className='font-semibold text-lg'>{item.name}</h3>
                    <span className='text-sm text-gray-500'>Femenutum odio co.</span>
                    <div className='flex justify-center text-yellow-500 mt-1'>
                      <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}

          </Swiper>
        </div>
      </div>
</div>


  {/* Prices Section */}
<div className='mt-20'>
  <div className='container mx-auto'>

    {/* Section Heading */}
    <div className='text-center mb-10'>
  <h2 className='text-3xl font-bold text-gray-800 mb-2 flex justify-center items-center gap-2'>
    <PiStarFourFill className='text-yellow-500 text-4xl' />
    Get to Know Us
  </h2>
  <p className='text-gray-600 max-w-xl mx-auto'>
    Best Holiday Package
  </p>
</div>
    {/* Pricing Cards */}
    <div className='grid grid-cols-1 xl:grid-cols-3 gap-8'>

      {/* Card 1 */}
      <div className='space-y-4 bg-white p-6 rounded-xl shadow-2xl border border-gray-200'>
        <h1 className='text-xl font-bold text-purple-700'>$99/Month</h1>

        <div className='flex gap-3 items-center'>
          <img src={images} alt='images' className='w-36 h-14 rounded-full object-cover' />
          <img src={images1} alt='images' className='w-16 h-16 rounded-full object-cover' />
        </div>

        <div>
          <h1 className='text-xl font-bold'>Turkey Tour</h1>
          <p className='text-gray-600'>We don't just work with concrete, we are approachable.</p>
        </div>
        <hr />

        <div className='flex flex-col space-y-2 text-gray-700'>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Audio Performance</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
        </div>
          <div>
            <button className='border border-stone-300 px-8 py-2 rounded-xl bg-black text-white'>Get started</button>
        </div>
      </div>

      {/* Card 2 */}
      <div className='space-y-4 bg-white p-6 rounded-xl shadow-2xl border border-gray-200'>
        <h1 className='text-xl font-bold text-purple-700'>$79/Month</h1>

        <div className='flex gap-3 items-center'>
          <img src={images} alt='images' className='w-36 h-14 rounded-full object-cover' />
          <img src={images1} alt='images' className='w-16 h-16 rounded-full object-cover' />
        </div>

        <div>
          <h1 className='text-xl font-bold'>Full Travel</h1>
          <p className='text-gray-600'>We don't just work with concrete, we are approachable.</p>
        </div>
        <hr/>

        <div className='flex flex-col space-y-2 text-gray-700'>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Audio Performance</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
        </div>
          <div>
            <button className='border border-stone-300 px-8 py-2 rounded-xl bg-black text-white'>Get started</button>
        </div>
      </div>

      {/* Card 3 */}
      <div className='space-y-4 bg-white p-6 rounded-xl shadow-2xl border border-gray-200'>
        <h1 className='text-xl font-bold text-purple-700'>$49/Month</h1>

        <div className='flex gap-3 items-center'>
          <img src={images} alt='images' className='w-36 h-14 rounded-full object-cover' />
          <img src={images1} alt='images' className='w-16 h-16 rounded-full object-cover' />
        </div>

        <div>
          <h1 className='text-xl font-bold'>World Travel</h1>
          <p className='text-gray-600'>We don't just work with concrete, we are approachable.</p>
        </div>
        <hr/>

        <div className='flex flex-col space-y-2 text-gray-700'>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Audio Performance</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
          <p className='flex gap-2 items-center'><HiCheckBadge className='text-green-500 size-5' /> Generation Technology</p>
        </div>
        <div>
            <button className='border border-stone-300 px-8 py-2 rounded-xl bg-black text-white'>Get started</button>
        </div>
      </div>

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
  );
};

export default About;
