import React from 'react';
import Image from 'next/image';
import heroimg1 from "../../../../public/images/heroimg1.jpg";
import heroimg2 from "../../../../public/images/heroimg2.jpg";
import heroimg3 from "../../../../public/images/heroimg3.jpg";

const Homepage1 = () => {
  return (
    <div className='bg-[#dedcd8] w-full h-[100vh] md:h-[80vh] flex flex-col justify-center items-center px-4 py-12 md:py-16 lg:py-20 overflow-hidden'>
      <div className='max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16'>
        {/* Text Content Section */}
        <section className='w-full mt-[20px] lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left'>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-serif font-light text-[#574e49] mb-6 tracking-wide'>
            Style Beyond Boundaries
          </h1>
          <h2 className='text-md md:text-md text-[#574e49]/90 font-sans font-light mb-8 leading-relaxed max-w-lg'>
            Welcome to Mayor & Co, where fashion transcends the seasonal and enters the realm of the eternal. 
            We believe that true style is not found in the fleeting whisper of a trend.
          </h2>
          <button className="bg-[#574e49] text-white text-sm font-bold px-8 py-4 rounded-[8px] shadow-md hover:bg-[#8b5e3c] transition-colors transform hover:scale-105 transition-transform duration-300">
            Shop now
          </button>
        </section>

        {/* Image Gallery Section */}
         <section className='flex gap-[10px]'>
            <div className='flex flex-col gap-[17px]'>
              <Image className='hover:scale-110 rounded-[7px]  transition-transform duration-700' src={heroimg1} alt='img'></Image>  
              <Image className='hover:scale-110 rounded-[7px] transition-transform duration-700' src={heroimg2} alt='img'></Image>
            </div>
            <div>
                 <Image className='hover:scale-110 rounded-[7px] transition-transform duration-700' src={heroimg3} alt='img'></Image>
            </div>
        </section>
      </div>
    </div>
  );
};

export default Homepage1;