"use client";
import React from 'react';
import { curatedData } from '../Data/data';
import Image from 'next/image';
import { motion } from "framer-motion";

const Homepage2 = () => {
  return (
    <section className="w-full bg-white py-10 px-4 sm:px-6 lg:px-8 mt-12 md:mt-10 lg:mt-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
           <h1 className='text-center text-[30px] font-bold font-serif'>Curated Looks for you</h1>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {curatedData.map((data, index) => (
            <motion.div 
              key={data.title}
              className="bg-[#dedcd8] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Image Container */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden">
                <Image
                  src={data.image}
                  alt={data.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Content Container */}
              <div className="p-5 flex flex-col flex-grow">
                <h2 className="text-xl font-serif text-[#2a2724] mb-2">{data.title}</h2>
                <p className="text-sm text-[#574e49]/90 mb-4 flex-grow line-clamp-3">
                  {data.description}
                </p>
                
                <motion.button 
                  className="w-full bg-[#574e49] text-white text-sm font-medium py-3 rounded-lg shadow-md hover:bg-[#8b5e3c] transition-colors flex items-center justify-center"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Own This Look
                  <svg 
                    className="ml-2 w-4 h-4" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Homepage2;