"use client"
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Homepage5 = () => {
  return (
    <div className="w-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-[80%] mx-auto">
        <motion.div 
          className="flex flex-col lg:flex-row bg-[#574e49] rounded-md overflow-hidden shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Text Content Section - Moved slightly to the left */}
          <section className="w-full lg:w-3/5 flex flex-col justify-center items-center lg:items-start text-center lg:text-left p-6 md:p-8 lg:p-10 lg:pl-12">
            <motion.h1 
              className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3 md:mb-4 leading-tight"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Ready To Transform <br className="hidden sm:block" /> Your Style?
            </motion.h1>
            
            <motion.p 
              className="text-base text-white/90 mb-4 md:mb-5 max-w-md"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Shop now and find your new favourite style today.
            </motion.p>
            
            <motion.button 
              className="bg-white text-[#574e49] text-sm font-bold px-6 py-3 rounded-md shadow-sm hover:bg-[#e8e5e0] transition-colors duration-300 transform hover:scale-105 w-full sm:w-auto"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.6 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Shopping
              <svg 
                className="inline-block ml-2 w-4 h-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </motion.button>
          </section>

          {/* Image Section - Reduced Width */}
          <section className="w-full lg:w-2/5">
            <div className="relative h-48 md:h-56 lg:h-full w-full">
              <Image
                src="/images/couple.jpg"
                alt="Fashionable couple showcasing style transformation"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#574e49]/30 to-transparent lg:bg-gradient-to-r"></div>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default Homepage5;