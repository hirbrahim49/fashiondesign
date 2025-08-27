import React from 'react'
import { MdOutlineShoppingBag } from "react-icons/md";
import { LuTrophy } from "react-icons/lu";
import { TiShoppingBag } from "react-icons/ti";
const Homepage4 = () => {
  return (
    <div className='w-[100%] py-[16px] flex flex-col items-center gap-[50px]'>
        <section>
            <h1 className='text-center text-[30px] font-bold font-serif'>Why Choose Us</h1> 
            </section>
        <section className='w-[80%]  mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
         <div className='flex flex-col justify-center items-center gap-[10px]'>
            <p className='text-center text-[30px] px-[15px] py-[15px] bg-[#dedcd8] rounded-md'><MdOutlineShoppingBag /></p>
            <h1 className='text-center font-serif font-bold text-[20px]'>Exclusive Design</h1>
            <h2 className='text-center font-sans'>Our collections feature original, limited-run designs that you won't find anywhere else</h2>
         </div>
         <div className='flex flex-col justify-center items-center gap-[10px]'>
             <p className='text-center text-[30px] px-[15px] py-[15px] bg-[#dedcd8] rounded-md'><LuTrophy /></p>
            <h1 className='text-center font-serif font-bold text-[20px]'>Top Quality</h1>
            <h2 className='text-center font-sans'>We source only the finest materials and employ meticulous craftsmanship in every stitch</h2>
         </div>
         <div className='flex flex-col justify-center items-center gap-[10px]'>
             <p className='text-center text-[30px] px-[15px] py-[15px] bg-[#dedcd8] rounded-md'><TiShoppingBag /></p>
            <h1 className='text-center font-serif font-bold text-[20px]'>Fast Shipping</h1>
            <h2 className='text-center font-sans'>We ensure your carefully curated pieces arrive promptly with our streamlined delivery process</h2>
         </div>
        </section>
    </div>
  )
}

export default Homepage4