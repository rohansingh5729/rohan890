"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/pages/products-page' },
    { name: 'About', path: '/pages/about' },
    { name: 'Contact', path: '/pages/contacts' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-gray-900 shadow-lg py-2' : 'bg-gray-900/90 py-4 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo with 3D Icon */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center"
          >
            <Link href="/" className="flex items-center space-x-3 group">
              {/* 3D Logo Icon */}
              <div className="relative w-12 h-12 perspective-1000">
                <motion.div
                  className="w-full h-full relative transform-style-3d"
                  animate={{ 
                    rotateY: [0, 360],
                    rotateX: [0, 10, 0, -10, 0]
                  }}
                  transition={{ 
                    rotateY: {
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    },
                    rotateX: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: [null, 180],
                    transition: { duration: 0.6 }
                  }}
                >
                  {/* Front face */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-xl flex items-center justify-center transform translate-z-2 border-2 border-white/20"
                       style={{ transform: 'translateZ(8px)' }}>
                    <svg 
                      className="w-6 h-6 text-white" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M21 4H3C1.89543 4 1 4.89543 1 6V18C1 19.1046 1.89543 20 3 20H21C22.1046 20 23 19.1046 23 18V6C23 4.89543 22.1046 4 21 4Z" fill="white" opacity="0.2"/>
                      <path d="M3 8H21V10H3V8Z" fill="white" opacity="0.3"/>
                      <circle cx="6" cy="15" r="1.5" fill="white"/>
                      <circle cx="9.5" cy="15" r="1.5" fill="white"/>
                      <circle cx="13" cy="15" r="1.5" fill="white"/>
                      <path d="M17 13.5L19 16.5L21 13.5" stroke="white" strokeWidth="1.5" fill="none"/>
                    </svg>
                  </div>
                  
                  {/* Side face (3D effect) */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-700 to-pink-700 rounded-xl transform -translate-x-1 translate-y-1 -translate-z-2 opacity-50"
                       style={{ transform: 'translateZ(-4px) translateX(2px) translateY(2px)' }} />
                  
                  {/* Bottom face (3D effect) */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-800 to-pink-800 rounded-xl transform translate-y-2 -translate-z-2 opacity-30"
                       style={{ transform: 'translateZ(-4px) translateY(4px)' }} />
                </motion.div>
              </div>
              
              {/* Brand Name with Urban Style */}
              <div className="flex flex-col">
                <div className="text-xl font-black tracking-wider">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">URBAN</span>
                  <span className="text-white">WEAR</span>
                </div>
                <div className="text-xs font-medium tracking-[0.3em] text-gray-400 -mt-1">
                  STYLE
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                onHoverStart={() => setActiveLink(link.name)}
                onHoverEnd={() => setActiveLink(null)}
                className="relative"
              >
                <Link
                  href={link.path}
                  className={`px-3 py-2 text-sm font-medium transition-colors relative ${activeLink === link.name ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                >
                  {link.name}
                  {activeLink === link.name && (
                    <motion.div
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-pink-500"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
            
            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg hover:shadow-purple-500/25 transition-shadow"
            >
              Shop Now
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <motion.div 
            className="md:hidden"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-gray-800 shadow-lg"
          >
            <div className="px-2 pt-2 pb-4 space-y-2">
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href={link.path}
                    className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700 transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full text-sm font-semibold mt-2"
              >
                Shop Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}