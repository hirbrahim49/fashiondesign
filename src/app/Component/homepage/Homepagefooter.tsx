"use client";
import React, { useState } from 'react';
import { motion } from "framer-motion";
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiHeart, FiCheck, FiX } from 'react-icons/fi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/simple-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ 
          type: 'success', 
          text: data.message || 'Thank you for subscribing! You will receive exclusive fashion updates soon.' 
        });
        setEmail(''); // Clear the input on success
      } else {
        setMessage({ 
          type: 'error', 
          text: data.error || 'Subscription failed. Please try again.' 
        });
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Network error. Please check your connection and try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="w-full bg-[#2a2724] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-2xl font-bold mb-4">Style Beyond Boundaries</h3>
            <p className="text-[#dedcd8] text-sm leading-relaxed mb-6">
              Curated fashion that transcends trends and celebrates individual expression through timeless elegance.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="p-2 bg-[#574e49] rounded-full hover:bg-[#8b5e3c] transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiInstagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="p-2 bg-[#574e49] rounded-full hover:bg-[#8b5e3c] transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiTwitter className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="p-2 bg-[#574e49] rounded-full hover:bg-[#8b5e3c] transition-colors"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiFacebook className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-serif text-lg font-semibold mb-4">Collections</h4>
            <ul className="space-y-3">
              {['Spring Collection', 'Summer Essentials', 'Autumn Styles', 'Winter Luxury', 'Limited Edition'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#dedcd8] hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-serif text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Our Story', 'Sustainability', 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#dedcd8] hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-serif text-lg font-semibold mb-4">Stay Updated</h4>
            <p className="text-[#dedcd8] text-sm mb-4">
              Subscribe to receive exclusive offers and style insights
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3 bg-[#574e49] border border-[#8b5e3c] rounded-lg text-white placeholder-[#dedcd8] focus:outline-none focus:ring-2 focus:ring-[#8b5e3c] text-sm"
                  required
                  disabled={isLoading}
                />
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#8b5e3c] text-white px-4 py-3 rounded-lg font-medium hover:bg-[#a67c52] transition-colors flex items-center justify-center text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ y: isLoading ? 0 : -2 }}
                  whileTap={{ scale: isLoading ? 1 : 0.98 }}
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <FiMail className="mr-2" />
                      Subscribe
                    </>
                  )}
                </motion.button>
              </div>

              {/* Message Display */}
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center space-x-2 p-3 rounded-lg text-sm ${
                    message.type === 'success' 
                      ? 'bg-green-900/30 text-green-300' 
                      : 'bg-red-900/30 text-red-300'
                  }`}
                >
                  {message.type === 'success' ? (
                    <FiCheck className="w-4 h-4" />
                  ) : (
                    <FiX className="w-4 h-4" />
                  )}
                  <span>{message.text}</span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div 
          className="border-t border-[#574e49] my-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <motion.p 
            className="text-[#dedcd8] text-sm flex items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            © 2024 Style Beyond Boundaries. Made with <FiHeart className="mx-1 text-red-400" /> by Ibrahim
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-6 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {['Privacy Policy', 'Terms of Service', 'Shipping Policy', 'Returns', 'Contact'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#dedcd8] hover:text-white transition-colors whitespace-nowrap"
              >
                {item}
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="bg-[#1a1714] py-4 px-4 sm:px-6 lg:hidden">
        <div className="flex justify-between items-center text-xs text-[#dedcd8]">
          <span>© 2024 Style Beyond</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;