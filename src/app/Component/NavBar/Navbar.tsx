"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaUser } from "react-icons/fa";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Navigation items
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItemVariants = {
    hover: { 
      y: -2,
      color: "#8b5e3c",
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.98 
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-sm shadow-sm z-50 font-sans">
      {/* Desktop Navbar */}
      <div className="w-[97%] md:w-[95%] lg:w-[90%] mx-auto flex justify-between items-center px-4 py-3 md:px-6 md:py-4">
        {/* Logo */}
        <Link href="/" passHref className="flex items-center group">
          <motion.span
            className="text-2xl md:text-3xl font-serif text-[#574e49]"
            whileHover={{ color: "#8b5e3c" }}
            transition={{ duration: 0.2 }}
          >
            Mayor & Co
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex space-x-8 font-medium">
          {navItems.map((item) => (
            <motion.li 
              key={item.name}
              whileHover="hover"
              whileTap="tap"
              variants={navItemVariants}
            >
              <Link 
                href={item.path} 
                className={`transition-colors ${pathname === item.path ? 'text-[#8b5e3c] font-semibold' : 'text-[#574e49] hover:text-[#8b5e3c]'}`}
              >
                {item.name}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* User Icon */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[#574e49] hover:text-[#8b5e3c] transition-colors"
            aria-label="Account"
          >
            <FaUser className="text-lg" />
          </motion.button>

          {/* Join Us Button */}
          <motion.button 
            className="hidden md:flex items-center bg-[#574e49] text-white text-xs font-bold px-4 py-3 rounded-[8px] shadow-md hover:bg-[#8b5e3c] transition-colors"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Join us
          </motion.button>

          {/* Mobile Menu Button - Made more visible */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="lg:hidden text-[#574e49] hover:text-[#8b5e3c] transition p-2 bg-white rounded-md border border-gray-200 shadow-sm"
            aria-label="Menu"
          >
            {isMenuOpen ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Fixed Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Mobile Menu Content */}
            <motion.div
              ref={menuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ ease: "easeInOut", duration: 0.3 }}
              className="fixed top-0 right-0 w-full max-w-xs h-full bg-white shadow-2xl z-50 p-6  lg:hidden"
            >
              {/* Menu Header */}
              <div className="flex justify-between items-center mb-8">
                <span className="text-2xl font-serif text-[#574e49]">Mayor & Co</span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#574e49] hover:text-[#8b5e3c] transition p-1"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* Navigation Links */}
              <ul className="space-y-4 mb-8">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Link
                      href={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-2 text-lg transition-colors ${pathname === item.path ? 'text-[#8b5e3c] font-semibold' : 'text-[#574e49] hover:text-[#8b5e3c]'}`}
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile Account Actions */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex justify-around mb-6">
                  <button className="flex flex-col items-center text-[#574e49] hover:text-[#8b5e3c] transition-colors">
                    <FaUser className="text-xl mb-1" />
                    <span className="text-xs">Account</span>
                  </button>
                </div>
                
                <button className="w-full bg-[#574e49] text-white text-sm font-bold px-5 py-3 rounded-[8px] shadow-md hover:bg-[#8b5e3c] transition-colors">
                  Join us
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;