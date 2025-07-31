import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { BiSearchAlt2 } from "react-icons/bi";
import { GiHamburgerMenu } from "react-icons/gi";
import { VscChromeClose } from "react-icons/vsc";
import { MdFlight, MdOutlineArrowCircleRight } from "react-icons/md";
import travel from '../assets/travel.png';


const Navbar = () => {
    const [menu, setMenu] = useState(false)
    const toggleMenu = () => {
    setMenu(!menu)
}

const items = [
    {name:'Home',link:'/' },
    {name:'About',link:'/about' },
    {name:'Tour',link:'/tour' },
    {name:'Blog',link:'/blog' },
    {name:'Contact',link:'/contact' },
  ]

  return (
   <div id='Home'>
      <div className='fixed top-0 left-0 right-0 bg-white z-50 mt-5'>
      <div className='mx-auto w-full max-w-screen-xl border py-1 rounded-md border-stone-100 shadow-xl px-4 flex items-center justify-between'>
        
          <h1 className='flex items-center gap-1 font-Tektur text-2xl'>
            <MdFlight  className='size-8'/>
            Tourvisit</h1>
   <ul className='flex gap-6 lg:gap-10'>
            {items.map((item, index) => (
              <li key={index} className='hidden md:flex cursor-pointer hover:underline hover:underline-offset-8 text-base hover:text-amber-500'>
                <Link to={item.link}>{item.name}</Link>
              </li>
            ))}
          </ul>
    {/* search button*/}
       <button className='items-center border border-stone-200 rounded-full py-1 hidden lg:flex'>

        <input type='text' placeholder='Search' className='outline-none text-center bg-none'/>
        <BiSearchAlt2  className='bg-black text-white px-1 py-1 rounded-full size-6 items-center '/>

        </button>


     {/* menu bar sections*/}

  <button className='md:hidden' onClick={toggleMenu}>
      {menu? <VscChromeClose /> : <GiHamburgerMenu/>}
</button>

 </div>
    

    {/*side navbar*/}

     <div>

{ menu && (
  
  <ul className='flex flex-col top-0 left-0  items-center justify-center py-20 space-y-8
shadow-2xl md:hidden rounded-lg'>

       {items.map((item, index) => (
        <li key={index} className=' text-center hover:bg-amber-400 hover:px-4 py-2 hover:shadow-xl hover:rounded-full'>
          <a href={item.link}>
            {item.name}
          </a>
          </li>

       ))}

       </ul>

)}
</div>
</div>
</div>

  )
}

export default Navbar
