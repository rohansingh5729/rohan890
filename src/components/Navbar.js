"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Check for saved theme preference or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkMode(prefersDark);
    }
  }, []);

  // Apply theme class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/pages/products-page' },
    { name: 'About', path: '/pages/about' },
    { name: 'Contact', path: '/pages/contacts' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isDarkMode
        ? scrolled 
          ? 'bg-gray-900/95 shadow-lg shadow-gray-900/50 py-2 backdrop-blur-md border-b border-gray-800' 
          : 'bg-gray-900/90 py-4 backdrop-blur-sm'
        : scrolled 
          ? 'bg-white/95 shadow-lg shadow-amber-100/50 py-2 backdrop-blur-md border-b border-amber-100' 
          : 'bg-gradient-to-r from-amber-50 via-cream-50 to-orange-50 py-4 backdrop-blur-sm'
    }`}>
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
                  <div className={`absolute inset-0 rounded-xl shadow-xl flex items-center justify-center transform translate-z-2 border-2 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-purple-500 to-pink-500 border-white/20' 
                      : 'bg-gradient-to-br from-amber-400 to-orange-500 border-white/60 shadow-amber-200'
                  }`}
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
                  <div className={`absolute inset-0 rounded-xl transform -translate-x-1 translate-y-1 -translate-z-2 opacity-30 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-purple-700 to-pink-700' 
                      : 'bg-gradient-to-br from-amber-600 to-orange-700'
                  }`}
                       style={{ transform: 'translateZ(-4px) translateX(2px) translateY(2px)' }} />
                  
                  {/* Bottom face (3D effect) */}
                  <div className={`absolute inset-0 rounded-xl transform translate-y-2 -translate-z-2 opacity-20 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-purple-800 to-pink-800' 
                      : 'bg-gradient-to-br from-amber-700 to-orange-800'
                  }`}
                       style={{ transform: 'translateZ(-4px) translateY(4px)' }} />
                </motion.div>
              </div>
              
              {/* Brand Name with Urban Style */}
              <div className="flex flex-col">
                <div className="text-xl font-black tracking-wider">
                  <span className={`text-transparent bg-clip-text ${
                    isDarkMode 
                      ? 'bg-gradient-to-r from-purple-400 to-pink-400' 
                      : 'bg-gradient-to-r from-amber-500 to-orange-600'
                  }`}>
                    URBAN
                  </span>
                  <span className={isDarkMode ? 'text-white' : 'text-gray-800'}>WEAR</span>
                </div>
                <div className={`text-xs font-medium tracking-[0.3em] -mt-1 ${
                  isDarkMode ? 'text-gray-400' : 'text-amber-600'
                }`}>
                  STYLE
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                onHoverStart={() => setActiveLink(link.name)}
                onHoverEnd={() => setActiveLink(null)}
                className="relative"
              >
                <Link
                  href={link.path}
                  className={`px-3 py-2 text-sm font-medium transition-colors relative ${
                    isDarkMode
                      ? activeLink === link.name 
                        ? 'text-white' 
                        : 'text-gray-300 hover:text-white'
                      : activeLink === link.name 
                        ? 'text-amber-600' 
                        : 'text-gray-600 hover:text-amber-600'
                  }`}
                >
                  {link.name}
                  {activeLink === link.name && (
                    <motion.div
                      layoutId="navUnderline"
                      className={`absolute bottom-0 left-0 w-full h-0.5 rounded-full ${
                        isDarkMode 
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                          : 'bg-gradient-to-r from-amber-400 to-orange-500'
                      }`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
            
            {/* Theme Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all ${
                isDarkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
              }`}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDarkMode ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 180, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FiSun className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -180, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FiMoon className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
            
            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full text-sm font-semibold shadow-lg transition-all ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-purple-500/25 hover:from-purple-700 hover:to-pink-700' 
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-amber-200/50 hover:from-amber-600 hover:to-orange-600'
              }`}
            >
              Shop Now
            </motion.button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Mobile Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all ${
                isDarkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
              }`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
            </motion.button>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none transition-colors ${
                isDarkMode ? 'text-white hover:text-purple-400' : 'text-gray-700 hover:text-amber-600'
              }`}
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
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
            className={`md:hidden overflow-hidden shadow-xl border-t ${
              isDarkMode 
                ? 'bg-gray-900/95 backdrop-blur-md border-gray-800' 
                : 'bg-white/95 backdrop-blur-md border-amber-100'
            }`}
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
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      isDarkMode 
                        ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                        : 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                    }`}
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
                className={`w-full px-6 py-3 rounded-full text-sm font-semibold mt-2 shadow-lg transition-all ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-purple-500/25' 
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-amber-200/50'
                }`}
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