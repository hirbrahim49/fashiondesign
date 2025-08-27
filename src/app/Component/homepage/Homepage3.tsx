"use client"
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Homepage3 = () => {
  return (
    <div className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Image Section */}
          <motion.section 
            className="w-full lg:w-1/2 order-2 lg:order-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative w-full h-80 sm:h-96 lg:h-[500px] rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/images/whychooseus.jpg"
                alt="Mayor & Co team working on fashion design"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
          </motion.section>

          {/* Content Section */}
          <motion.section 
            className="w-full lg:w-1/2 order-1 lg:order-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h1 className="text-3xl sm:text-4xl font-serif font-light text-[#2a2724] mb-6">
              Who We Are
            </h1>
            
            <div className="space-y-4 mb-8">
              <p className="text-md font-sans text-[#574e49] leading-relaxed">
                At Mayor & Co, we design for the individual who sees clothing as armor and art. 
                We are a collective of passionate designers, pattern-makers, and creatives who 
                believe that what you wear should empower you to express your most authentic self.
              </p>
              
              <p className="text-md font-sans text-[#574e49] leading-relaxed">
                Our philosophy is built on the pillars of modern elegance, wearability, and conscious 
                creation. We move beyond the traditional fashion calendar, focusing instead on crafting 
                versatile, high-impact pieces that work seamlessly within your life.
              </p>
            </div>
            
            <motion.button 
              className="bg-[#574e49] text-white text-base font-medium px-8 py-4 rounded-lg shadow-md hover:bg-[#8b5e3c] transition-colors duration-300 transform hover:scale-105"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Learn More
              <svg 
                className="inline-block ml-2 w-4 h-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.button>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default Homepage3;