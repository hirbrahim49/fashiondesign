"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from "framer-motion";

// Testimonial data
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Fashion Enthusiast",
    content: "The curated looks completely transformed my wardrobe. I finally feel confident in my style choices!",
    rating: 5,
    image: "/images/testy1.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Professional Stylist",
    content: "Exceptional attention to detail. Each piece tells a story and creates a cohesive, sophisticated look.",
    rating: 5,
    image: "/images/testy2.jpg"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Lifestyle Blogger",
    content: "The quality and craftsmanship are outstanding. I receive compliments every time I wear these pieces.",
    rating: 5,
    image: "/images/testy3.jpg"
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Art Director",
    content: "Perfect blend of timeless elegance and modern trends. My go-to for statement pieces that last.",
    rating: 5,
    image: "/images/testy4.jpg"
  }
];

const TestimonialsSection = () => {
  // Handle image loading errors with proper TypeScript typing
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    const fallbackElement = target.nextSibling as HTMLElement;
    
    if (target && fallbackElement) {
      target.style.display = 'none';
      fallbackElement.style.display = 'flex';
    }
  };

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#2a2724] mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-[#574e49]/80 max-w-2xl mx-auto">
            Discover why fashion lovers choose our curated collections for their signature style
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="bg-[#f8f7f5] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Rating Stars */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-amber-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-[#574e49] text-sm leading-relaxed mb-6 italic">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Customer Info with Actual Image */}
              <div className="flex items-center">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-[#dedcd8]">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                    onError={handleImageError}
                  />
                  {/* Fallback initials */}
                  <div 
                    className="absolute inset-0 bg-[#dedcd8] flex items-center justify-center hidden"
                  >
                    <span className="text-[#574e49] font-serif font-bold text-sm">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-serif font-semibold text-[#2a2724] text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-[#574e49]/70 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call-to-Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-lg text-[#574e49] mb-6">
            Join our community of style enthusiasts
          </p>
          <motion.button
            className="bg-[#574e49] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#8b5e3c] transition-colors duration-300"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Share Your Experience
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;